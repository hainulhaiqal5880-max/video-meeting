# Referensi: Manus 2.0 Style Launch Video

- **Sumber:** https://skillry.dev/skills/bs-manus2-0-style-launch-video
- **Versi:** v1.0.3 (diperbarui 2 Des 2026)
- **Diakses:** 7 Des 2026
- **Catatan:** Ringkasan ini diambil dari halaman listing publik. Isi `SKILL.md`, kode, dan repositori sumber tidak ditampilkan di halaman (skill berbayar, $4.99). Skill ini adalah studi gaya independen, tidak berafiliasi dengan Manus.

## Ringkasan

Mengubah nama produk atau URL website menjadi video peluncuran bergaya keynote "Manus 2.0", durasi **75–120 detik**, dipotong mengikuti ketukan musik (beat-synced).

Output:
- MP4 — 1080p (default), 2K (2560×1440), atau 4K (3840×2160)
- Film HTML yang bisa diedit (storyboard, engine, assets) dengan preview yang bisa di-scrub
- Skrip riset, capture UI, storyboard, render, dan QA

Cocok untuk: video launch, pengumuman produk, rekap fitur, promo gaya keynote.

## Gaya visual

| Elemen | Deskripsi |
| --- | --- |
| Kanvas | Latar "porcelain" (putih gading lembut) dengan tipografi kinetik besar |
| Divider bab | Kartu hitam "New ___" sebagai pemisah antar bagian |
| UI produk | Screenshot antarmuka asli + camera push-in halus + kursor hidup |
| Plate lanskap | Gambar lanskap dengan kartu frosted glass di atasnya |
| Reveal | Momen "One More Thing" menjelang akhir |
| Penutup | Satu kalimat penutup singkat + end card |
| Audio | Soundtrack instrumental, dipotong mengikuti beat (boleh pakai track berlisensi sendiri) |

## Struktur storyboard

1. **Cold open** yang tenang
2. **Satu kata hero** besar (kinetic type)
3. **3–5 pilar** fitur, masing-masing dibuka divider "New ___" lalu UI asli dengan push-in
4. **"One More Thing"** — satu kejutan/reveal
5. **Kalimat penutup** singkat + end card

Aturan: semua klaim hanya diambil dari website produk.

## Alur kerja

1. **Riset** — buka situs di browser, ambil screenshot desktop & mobile, logo, warna, copy; pilih 3–5 pilar dan satu reveal.
2. **Storyboard** — susun sesuai struktur di atas.
3. **Media (opsional, setelah daftar & biaya disetujui user)** — plate lanskap (generator gambar), b-roll 5 detik (generator video), soundtrack instrumental (ElevenLabs Music).
4. **Render** — dibangun sebagai HTML, dicek frame demi frame, dirender dengan headless Chrome + FFmpeg.

Catatan render: 4K butuh waktu ±2× dari 1080p; plate dibuat 3840×2160 untuk 4K, b-roll 1080p di-upscale.

## Kebutuhan teknis

- Node.js 20+
- FFmpeg
- playwright-core + Google Chrome (atau Playwright Chromium)
- Opsional: API key untuk generasi media

## Bukan untuk

- Video talking-head, narasi voiceover, subtitle
- Produk tanpa website atau UI
- Materi resmi Manus

## Contoh prompt

> Make a launch film for https://example.com in this style, about 110 seconds, with generated landscape plates and music.

## Relevansi untuk proyek video-meeting

Bisa dipakai sebagai acuan untuk membuat video launch/promo aplikasi video meeting ini: tunjukkan UI meeting asli (ruang rapat, share screen, chat) dengan push-in, bagi fitur ke divider "New ___", dan simpan satu fitur andalan untuk momen "One More Thing".
