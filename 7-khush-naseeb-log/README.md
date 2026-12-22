# 7 Khush Naseeb Log — animated reel (9:16, 1080x1920, 30 fps, 2:00)

Final video: `output/7-Khush-Naseeb-Log_9x16.mp4`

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
ffmpeg -f concat -safe 0 -i build/vid/list.txt -i build/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -t 120 -movflags +faststart output/7-Khush-Naseeb-Log_9x16.mp4
```
Needs Node + Playwright, ffmpeg, Python with numpy and scipy.
