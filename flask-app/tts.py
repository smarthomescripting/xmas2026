"""ElevenLabs text-to-speech with a local on-disk cache.

Every clip is stored as <cache_dir>/<sha256>.mp3, where the hash covers the
voice, model and text. A text is sent to ElevenLabs once; after that it is
served from disk.
"""
import hashlib
import os
import tempfile
import threading
from pathlib import Path

import requests

API_URL = "https://api.elevenlabs.io/v1/text-to-speech/{voice_id}"


class TTSError(RuntimeError):
    pass


class TTS:
    def __init__(self, api_key, cache_dir, voice_id, model_id):
        if not api_key:
            raise TTSError("ELEVENLABS_API_KEY is not set (put it in .env)")
        self.api_key = api_key
        self.voice_id = voice_id
        self.model_id = model_id
        self.cache_dir = Path(cache_dir)
        self.cache_dir.mkdir(parents=True, exist_ok=True)
        # Texts the app has rendered: audio id -> text. Only these can be
        # synthesized, so the endpoint can't be used to spend credits on
        # arbitrary input.
        self._texts = {}
        self._locks = {}
        self._guard = threading.Lock()

    def audio_id(self, text):
        """Register a text the app shows and return its audio id."""
        text = " ".join(text.split())
        key = f"{self.voice_id}|{self.model_id}|{text}"
        aid = hashlib.sha256(key.encode("utf-8")).hexdigest()
        with self._guard:
            self._texts[aid] = text
        return aid

    def path_for(self, aid):
        return self.cache_dir / f"{aid}.mp3"

    def get_audio(self, aid):
        """Return the path to the mp3 for `aid`, generating it if needed.

        Returns None if the id is unknown and not already cached.
        """
        path = self.path_for(aid)
        if path.exists():
            return path
        with self._guard:
            text = self._texts.get(aid)
            lock = self._locks.setdefault(aid, threading.Lock())
        if text is None:
            return None
        with lock:  # one ElevenLabs call per text, even with parallel requests
            if not path.exists():
                self._write_atomic(path, self._synthesize(text))
        return path

    def _synthesize(self, text):
        try:
            resp = requests.post(
                API_URL.format(voice_id=self.voice_id),
                params={"output_format": "mp3_44100_128"},
                headers={"xi-api-key": self.api_key, "Accept": "audio/mpeg"},
                json={"text": text, "model_id": self.model_id},
                timeout=60,
            )
        except requests.RequestException as e:
            raise TTSError(f"Could not reach ElevenLabs: {e}") from e
        if resp.status_code != 200:
            raise TTSError(f"ElevenLabs returned {resp.status_code}: {resp.text[:300]}")
        return resp.content

    def _write_atomic(self, path, data):
        fd, tmp = tempfile.mkstemp(dir=self.cache_dir, suffix=".part")
        try:
            with os.fdopen(fd, "wb") as f:
                f.write(data)
            os.replace(tmp, path)
        except BaseException:
            Path(tmp).unlink(missing_ok=True)
            raise
