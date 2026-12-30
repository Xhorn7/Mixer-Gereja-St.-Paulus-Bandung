# Mixer-Gereja-St.-Paulus-Bandung

Simulator mixer digital di browser buat latihan tim sound: kenalan tombol, misi, cari masalah, kuis, multitrack, dan simulasi ruangan.

## Cara buka

Buka `index.html` di browser, lalu tekan **Nyalakan suara**.

Untuk satu file yang gampang dikirim, jalankan `python3 pack.py`. Hasilnya `simulasi-mixer-gereja-ql1.html`.

## Isi

- `state.js`: nama channel, setelan awal, scene
- `audio.js`: mesin suara dan noise
- `ui.js`: konsol dan layar
- `kamera.js`: badan 3D, putar, geser, zoom
- `fonts.css`: font Barlow (lisensi OFL di `fonts.LICENSE`)
- `gl.js`: bodi 3D WebGL (pakai three.js, lisensi MIT di `three.LICENSE`)
- `latihan.js`: misi, cari masalah, kuis, multitrack, sound system

Simulasi tidak resmi, tidak berafiliasi dengan Yamaha.
