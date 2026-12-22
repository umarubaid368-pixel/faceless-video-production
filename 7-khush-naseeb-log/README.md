# 7 Khush Naseeb Log — animated reel (9:16, 1080x1920, 30 fps, 2:00)

Outputs (`output/`):

- `7-Khush-Naseeb-Log_Usman-Voice.mp4`: full video with narration and effects
- `7-Khush-Naseeb-Log_No-Voice_SFX-Only.mp4`: same video, effects and ambience only
- `Usman-Voice_2min_synced.mp3`: narration alone, 2:00 long; place it at 0:00 on the no-voice video

Every frame is drawn in code (Canvas 2D); there is no stock footage and no music. All scenes are symbolic.

| File | Purpose |
|---|---|
| `src/timeline.py` | Script, word timings, red keywords, scene starts → `timeline.json` |
| `src/engine.js` | Camera, characters, props, icons |
| `src/scenes.js` | Scenes, number cards, captions |
| `src/mix.py` | Narration placement, ambience and synthesised sound effects → `build/mix.wav` |
| `src/render.js` | Frames → video segments |

## Rebuild
```
python3 src/timeline.py
python3 src/mix.py
node src/render.js video build/vid 4
mkdir -p build/sm; for f in build/vid/seg*.mp4; do ffmpeg -y -i $f -c:v libx264 -preset medium -b:v 3000k -maxrate 7M -bufsize 9M -pix_fmt yuv420p build/sm/$(basename $f); done
sed 's#/build/vid/#/build/sm/#' build/vid/list.txt > build/sm/list.txt
V="-f concat -safe 0 -i build/sm/list.txt"; O="-map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t 120 -movflags +faststart"
ffmpeg $V -i build/mix.wav $O output/7-Khush-Naseeb-Log_Usman-Voice.mp4
ffmpeg $V -i build/stem_fx.wav $O output/7-Khush-Naseeb-Log_No-Voice_SFX-Only.mp4
ffmpeg -i build/stem_voice.wav -ac 1 -b:a 192k output/Usman-Voice_2min_synced.mp3
```
Needs Node + Playwright, ffmpeg, Python with numpy and scipy.
