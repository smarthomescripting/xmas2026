import os
from datetime import date

from dotenv import load_dotenv
from flask import Flask, abort, jsonify, render_template, send_file
from markupsafe import Markup, escape

from tts import TTS, TTSError

load_dotenv()

YEAR = 2026
CHRISTMAS = date(YEAR, 12, 24)  # Heiligabend; change to the 25th if you prefer

ADVENT = [
    "Door one! The countdown to Christmas 2026 has officially begun.",
    "Light a candle tonight and let its glow warm the room.",
    "Write down one thing you're grateful for this year.",
    "Today is a good day to bake the first batch of cookies.",
    "Saint Nicholas is near. Polish your boots and leave them by the door.",
    "Happy Saint Nicholas Day! I hope your boots were filled with treats.",
    "Pick out a cozy blanket and a Christmas film for tonight.",
    "Send a card to someone you haven't spoken to in a while.",
    "Hang one more ornament on the tree, just because.",
    "Make a mug of hot chocolate, with extra marshmallows.",
    "Take a winter walk and look for the brightest lights in town.",
    "Teach someone your favourite Christmas carol.",
    "Halfway there! Treat yourself to a piece of gingerbread.",
    "Wrap a present today, before the last-minute rush begins.",
    "Make a paper snowflake. No two are ever the same.",
    "Do a small kindness for a neighbour today.",
    "Roast some chestnuts, or at least think about it fondly.",
    "Call a friend and share your favourite holiday memory.",
    "Fill the house with the smell of cinnamon and oranges.",
    "Light the fourth candle. Christmas is almost here.",
    "Today is the shortest day. From here on, the light returns.",
    "Check your list twice. Santa certainly will.",
    "Tomorrow is Christmas Eve. Rest up for the celebrations.",
    "Merry Christmas! Thank you for counting down with me this year.",
]

app = Flask(__name__)
tts = TTS(
    api_key=os.environ.get("ELEVENLABS_API_KEY"),
    cache_dir=os.environ.get("AUDIO_CACHE_DIR", "audio_cache"),
    voice_id=os.environ.get("ELEVENLABS_VOICE_ID", "JBFqnCBsd6RMkjVDRZzb"),
    model_id=os.environ.get("ELEVENLABS_MODEL_ID", "eleven_multilingual_v2"),
)
UNLOCK_ALL = os.environ.get("XMAS_UNLOCK_ALL") == "1"


@app.template_global()
def say(text, tag="span", cls=""):
    """Render text with a button that plays its ElevenLabs audio.

    Use this for every piece of text the app shows: {{ say("Hello") }}
    """
    aid = tts.audio_id(text)
    cls_attr = f' class="{escape(cls)}"' if cls else ""
    return Markup(
        f'<{tag}{cls_attr} data-audio="/audio/{aid}.mp3">{escape(text)}'
        f'<button type="button" class="speak" aria-label="Read aloud">🔊</button></{tag}>'
    )


def today():
    return date.today()


def door_open(n):
    return UNLOCK_ALL or today() >= date(YEAR, 12, n)


def countdown_text():
    days = (CHRISTMAS - today()).days
    if days > 1:
        return f"{days} days until Christmas Eve."
    if days == 1:
        return "Just one more day until Christmas Eve!"
    if days == 0:
        return "It's Christmas Eve! Frohe Weihnachten!"
    return f"Christmas {YEAR} has come and gone. See you next year!"


@app.route("/")
def index():
    doors = [{"n": n, "open": door_open(n)} for n in range(1, 25)]
    return render_template("index.html", year=YEAR, countdown=countdown_text(), doors=doors)


@app.route("/door/<int:n>")
def door(n):
    if not 1 <= n <= 24:
        abort(404)
    if not door_open(n):
        return render_template(
            "door.html", n=n, year=YEAR,
            message=f"No peeking! Door {n} opens on December {n}.", locked=True,
        ), 403
    return render_template("door.html", n=n, year=YEAR, message=ADVENT[n - 1], locked=False)


@app.route("/audio/<aid>.mp3")
def audio(aid):
    if len(aid) != 64 or any(c not in "0123456789abcdef" for c in aid):
        abort(404)
    try:
        path = tts.get_audio(aid)
    except TTSError as e:
        app.logger.error("TTS failed: %s", e)
        return jsonify(error="Text-to-speech failed"), 502
    if path is None:
        abort(404)
    return send_file(path, mimetype="audio/mpeg", max_age=31536000)


@app.errorhandler(404)
def not_found(_):
    return render_template("door.html", n=None, year=YEAR,
                           message="Ho ho no! That page isn't here.", locked=True), 404


if __name__ == "__main__":
    app.run(debug=os.environ.get("FLASK_DEBUG") == "1", port=int(os.environ.get("PORT", 5000)))
