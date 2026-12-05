"""ElevenLabs text-to-speech with a local on-disk cache.

Every clip is stored as <cache_dir>/<sha256>.mp3, where the hash covers the
voice, model and text. Each text is sent to ElevenLabs once; after that it is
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


def normalize(text):
    return " ".join(text.split())


class TTS:
    def __init__(self, api_key, cache_dir, model_id):
        if not api_key:
            raise TTSError("ELEVENLABS_API_KEY is not set (put it in .env)")
        self.api_key = api_key
        self.model_id = model_id
        self.cache_dir = Path(cache_dir)
        self.cache_dir.mkdir(parents=True, exist_ok=True)
        self._locks = {}
        self._guard = threading.Lock()

    def path_for(self, text, voice_id):
        key = f"{voice_id}|{self.model_id}|{normalize(text)}"
        return self.cache_dir / (hashlib.sha256(key.encode("utf-8")).hexdigest() + ".mp3")

    def get_audio(self, text, voice_id):
        """Return the path to the mp3 for `text` in `voice_id`, calling ElevenLabs only on a cache miss."""
        path = self.path_for(text, voice_id)
        if path.exists():
            return path
        with self._guard:
            lock = self._locks.setdefault(path.name, threading.Lock())
        with lock:  # one ElevenLabs call per text, even with parallel requests
            if not path.exists():
                self._write_atomic(path, self._synthesize(normalize(text), voice_id))
        return path

    def _synthesize(self, text, voice_id):
        try:
            resp = requests.post(
                API_URL.format(voice_id=voice_id),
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
