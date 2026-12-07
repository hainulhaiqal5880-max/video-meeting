# AI VIDEO TRAINING — Launch Film (9:16)

Video recap ~58 detik bergaya "Manus 2.0 launch video" (lihat `../references/manus2-style-launch-video.md`),
dibuat daripada rakaman bengkel (`meet_2.zip`). Teks dalam Bahasa Melayu.

## Struktur
| Masa | Adegan |
| --- | --- |
| 0–4s | Cold open: "Satu bilik." / "Satu matlamat." |
| 4–8s | Hero: **AI** — VIDEO TRAINING |
| 8–12s | Shot luas bilik (beat drop muzik di 8s) |
| 12–38s | 4 bab: Ilmu / Cara / Idea / Rakan **Baharu** |
| 38–41s | Mozek "Satu sesi. Banyak cerita." |
| 41–49.5s | "Satu lagi perkara…" → "Kini, giliran anda." |
| 49.5–58s | End card + "Belajar. Cuba. Cipta." |

## Cara bina semula
```bash
scripts/extract-clips.sh /path/to/video_compressed_30mb.MP4   # klip -> assets/clips (24fps JPG)
open index.html                                               # preview + scrub
node scripts/render.mjs                                       # -> out/ai-video-training-9x16.mp4
node scripts/render.mjs --stills 5,10,30                      # still frames untuk QA
```
Keperluan: Node 20+, FFmpeg, Playwright (Chromium).

## Muzik
`assets/audio/music.mp3` — dijana dengan ElevenLabs Music (120 BPM), disunting kepada 58s:
intro dipendekkan supaya drop jatuh tepat di 8.0s, dan satu bar badan lagu diulang.
Semua potongan adegan jatuh pada grid beat 0.5s.
