# Earth Rescue 2100

A 3D point-and-click adventure that runs in the browser. In the year 2100 robots have taken over the world and nobody celebrates Christmas any more. Can you save humanity?

After the AI is switched off, one robot is still awake: **Kringle**, a little toy-delivery robot from 2031 in the garage. Help it remember what Christmas was, and it comes along to bring Christmas back.

## Play

Open `index.html` in a current browser (WebGL2 required). No server or dependencies are needed.

## Play with voice

Run the Flask server to hear every line of the game spoken, with voices from
[ElevenLabs](https://elevenlabs.io): the intro story, everything the hero says,
hints, flight captions and the ending. Kringle has a voice of its own.

```sh
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
cp .env.example .env        # then put your ElevenLabs API key in .env
.venv/bin/python app.py     # open http://localhost:5000
```

- Voices are set in `.env`: `ELEVENLABS_VOICE_ID` for the hero and narrator,
  `ELEVENLABS_VOICE_KRINGLE` for Kringle (any voice ID from your ElevenLabs voice library).
  Kringle's lines are the `kringle-lines` block in `src/kringle.js`.
- Each line is generated once and cached in `audio_cache/`, so replaying costs nothing.
  `.venv/bin/flask --app app prewarm` generates all lines up front.
- Only text that appears in the game can be voiced (the server reads it from `index.html`),
  so the server can't be used to spend your credits on other text.
- `.env` and `audio_cache/` are git-ignored. Never commit your API key.
- The 🗣 Voice button turns speech on and off. Opened as a plain file, the game stays silent.

### Running on a server

`app.py` is a Flask (WSGI) app. Start it with a WSGI server, from the project folder
so `.env` and `audio_cache/` are found:

```sh
gunicorn -w 2 -b 127.0.0.1:8000 app:app
```

With uvicorn, add `--interface wsgi`. Without it uvicorn treats Flask as an ASGI app and
every request fails with `Flask.__call__() missing 1 required positional argument: 'start_response'`:

```sh
uvicorn app:app --interface wsgi --host 127.0.0.1 --port 8000
```

| | Desktop | Phone |
|---|---|---|
| Move / drive | WASD or arrow keys | Thumb stick |
| Look | Drag | Drag |
| Use | Click | Tap |
| Flight mode | F or button | Button |
| Music | M or button | Button |
| Voice | Button | Button |

## Build

`index.html` is generated from the files in `src/`:

```sh
./build.sh
```

Graphics, sound and music are all generated in code (own WebGL2 renderer, WebAudio).
