"""Serves Earth Rescue 2100 and voices its text with ElevenLabs.

  GET /                 the game (index.html)
  GET /voice?text=...&who=hero|kringle
                        mp3 of one line of game text in that character's voice,
                        cached in audio_cache/

Only text that appears in the game can be voiced: the allowlist is read from
index.html, so the endpoint can't be used to spend credits on other text.
"""
import html
import os
import re
from pathlib import Path

import click
from dotenv import load_dotenv
from flask import Flask, abort, jsonify, request, send_file

from tts import TTS, TTSError, normalize

load_dotenv()

ROOT = Path(__file__).resolve().parent
GAME = ROOT / "index.html"

# static_folder=None: only index.html is served, never other files in the repo (like .env)
app = Flask(__name__, static_folder=None)
tts = TTS(
    api_key=os.environ.get("ELEVENLABS_API_KEY"),
    cache_dir=os.environ.get("AUDIO_CACHE_DIR", ROOT / "audio_cache"),
    model_id=os.environ.get("ELEVENLABS_MODEL_ID", "eleven_multilingual_v2"),
)


# Who speaks in which voice. "hero" is also the narrator.
VOICES = {
    "hero": os.environ.get("ELEVENLABS_VOICE_ID", "JBFqnCBsd6RMkjVDRZzb"),
    "kringle": os.environ.get("ELEVENLABS_VOICE_KRINGLE", "IKne3meq5aSn9XLyUdCD"),
}


def touch_text(s):
    """Python copy of touchText() in src/game.js: the wording phones get."""
    s = s.replace("Hold W to drive out", "Push the stick up to drive out", 1)
    s = s.replace("Hold W and drive", "Push the stick up and drive", 1)
    s = re.sub(r"^Press ", "Tap ", s)
    s = s.replace("Press FLIGHT", "Tap FLIGHT", 1)
    s = re.sub(r"\bClick (the|'|it|the old)", r"Tap \1", s)
    return s.replace("Click 'steel", "Tap 'steel", 1)


def game_texts(source):
    """Every text the game can show: JS string literals plus the intro story."""
    found = set()
    for lit in re.findall(r'"((?:[^"\\\n]|\\.)*)"', source):
        lit = re.sub(r"\\(.)", r"\1", lit)
        if re.search(r"[A-Za-z]{2}", lit) and "<" not in lit:
            found.add(lit)
    story = re.search(r'<div id="story">(.*?)</div>', source, re.S)
    if story:
        for line in re.findall(r"<(?:h1|p)[^>]*>(.*?)</(?:h1|p)>", story.group(1), re.S):
            found.add(html.unescape(re.sub(r"<[^>]+>", "", line)))
    return {normalize(t) for t in found} | {normalize(touch_text(t)) for t in found}


def kringle_texts(source):
    """Lines in the kringle-lines block of src/kringle.js: spoken in Kringle's voice."""
    block = re.search(r"/\* kringle-lines.*?\*/(.*?)/\* end kringle-lines \*/", source, re.S)
    return game_texts(block.group(1)) if block else set()


_allowed = {"mtime": None, "texts": set(), "kringle": set()}


def _load():
    """Read the game texts, again whenever index.html is rebuilt."""
    mtime = GAME.stat().st_mtime
    if mtime != _allowed["mtime"]:
        source = GAME.read_text(encoding="utf-8")
        _allowed.update(mtime=mtime, texts=game_texts(source), kringle=kringle_texts(source))
    return _allowed


def allowed_texts():
    return _load()["texts"]


def speaker_of(text):
    """Who says this line, for prewarm: Kringle for his lines, otherwise the hero."""
    return "kringle" if normalize(text) in _load()["kringle"] else "hero"


@app.route("/")
def index():
    return send_file(GAME, mimetype="text/html", max_age=0)


@app.route("/voice")
def voice():
    text = normalize(request.args.get("text", ""))
    who = request.args.get("who", "hero")
    if not text or text not in allowed_texts() or who not in VOICES:
        abort(404)
    try:
        path = tts.get_audio(text, VOICES[who])
    except TTSError as e:
        app.logger.error("TTS failed: %s", e)
        return jsonify(error="Text-to-speech failed"), 502
    return send_file(path, mimetype="audio/mpeg", max_age=31536000)


@app.cli.command("prewarm")
def prewarm():
    """Generate and cache audio for every game text up front, each in its speaker's voice."""
    texts = sorted(allowed_texts())
    new = [t for t in texts if not tts.path_for(t, VOICES[speaker_of(t)]).exists()]
    click.echo(f"{len(texts)} texts, {len(texts) - len(new)} already cached, {len(new)} to generate")
    for i, t in enumerate(new, 1):
        try:
            tts.get_audio(t, VOICES[speaker_of(t)])
            click.echo(f"[{i}/{len(new)}] {t}")
        except TTSError as e:
            click.echo(f"[{i}/{len(new)}] FAILED {t}: {e}", err=True)


if __name__ == "__main__":
    app.run(debug=os.environ.get("FLASK_DEBUG") == "1", port=int(os.environ.get("PORT", 5000)))
