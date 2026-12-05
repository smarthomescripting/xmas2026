# Earth Rescue 2100

A 3D point-and-click adventure that runs in the browser. In the year 2100 robots have taken over the world and nobody celebrates Christmas any more. Can you save humanity?

## Play

Open `index.html` in a current browser (WebGL2 required). No server or dependencies are needed.

| | Desktop | Phone |
|---|---|---|
| Move / drive | WASD or arrow keys | Thumb stick |
| Look | Drag | Drag |
| Use | Click | Tap |
| Flight mode | F or button | Button |
| Music | M or button | Button |

## Build

`index.html` is generated from the files in `src/`:

```sh
./build.sh
```

Graphics, sound and music are all generated in code (own WebGL2 renderer, WebAudio).
