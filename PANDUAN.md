# Panduan WANTARA (baca sekali, lalu selesai)

## A. Pasang (sekali saja)

1. **Repo**: di GitHub buat repo public `wargantara-news` (kosong). Klik *Add file → Upload files*, lalu seret SEMUA isi folder ini (bukan folder induknya). Commit.
2. **File tersembunyi**: `.pages.yml` sering tidak ikut terseret (file berawalan titik). Cek di repo. Kalau tidak ada: *Add file → Create new file*, nama `.pages.yml`, tempel isinya, commit.
3. **GitHub Pages**: Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`. Custom domain: `news.wargantara.xyz`. Tunggu build hijau di tab Actions, lalu centang *Enforce HTTPS* kalau sudah muncul.
4. **Cloudflare DNS**: CNAME `news` → `USERNAMEGITHUB.github.io`, proxy mati (awan abu-abu).
5. **Pages CMS**: buka app.pagescms.org, login GitHub, pilih repo. Kalau form tidak muncul, buka *Configuration* dan pastikan tidak ada tanda Invalid.
6. **Hapus contoh**: hapus 11 artikel contoh di koleksi Artikel setelah ada tulisan asli.

## B. Cara menulis artikel (semua lewat Pages CMS → Artikel → Tulis artikel baru)

| Kolom | Fungsinya |
|---|---|
| Judul, Isi | Ya itu. |
| **Rubrik** | Fana / Gaib / Lintas / Persona. **Ini satu-satunya yang menentukan artikel masuk kolom/halaman mana.** |
| **Berita utama** | Centang = jadi berita besar halaman depan. Yang dipakai: artikel terbaru yang dicentang. Tidak ada yang dicentang = artikel terbaru apa saja. |
| **Sorotan** | Centang = masuk kolom Sorotan (5 terbaru yang tampil). Tidak ada yang dicentang = diisi artikel terbaru. |
| Ringkasan | Teks kecil di bawah judul. Kosong = diambil dari awal isi. |
| Gambar | Opsional. Kosong = kotak abu-abu placeholder. |
| Terbitkan | Matikan untuk simpan sebagai draf. |

Otomatis (tidak perlu diatur): kolom Fana dan Gaib di halaman depan = 3 artikel terbaru rubrik itu. Blok Persona = artikel Persona terbaru. Halaman `/fana/`, `/gaib/`, `/lintas/`, `/persona/` = semua artikel rubrik itu, terbaru dulu.

Mau pindah artikel dari Sorotan: buka artikelnya, hilangkan centang, Save. Selesai.

## C. Backdate

Ubah kolom **Tanggal terbit** ke tanggal lampau, Save. Urutan di semua halaman ikut. URL dan nama file tidak berubah, karena nama file hanya dari judul (`kabut-di-batas-antara.md`) dan URL-nya `/baca/kabut-di-batas-antara/`.

Catatan teknis: di `_config.yml` ada `future: true`, artinya tanggal yang lebih maju dari jam sekarang tetap langsung terbit (bukan terjadwal). Sengaja, supaya artikel tidak "hilang" karena selisih zona waktu Pages CMS dan Jakarta. Kalau suatu saat mau tanggal masa depan ditahan, ganti jadi `future: false`.

## D. Rubrik Gaib dan keamanan

Gerbang Gaib adalah efek cerita, bukan keamanan. Isi artikel Gaib tetap ada di HTML dan di repo public. Kalau suatu saat butuh yang benar-benar tertutup: Cloudflare Access di depan `/gaib/` dan `/baca/` artikel Gaib, atau pindah ke Ghost. Rubrik Gaib sengaja tidak dimasukkan ke RSS.

Pilihan "perbatasan" dan "entitas" saat ini sama persis (Fana + Gaib + Lintas terbuka). Mau dibedakan nanti: di `assets/css/style.css` ada aturan `html[data-role=...]`, tinggal tambah class baru.

## E. Kalau ada yang aneh

- **Artikel baru tidak muncul**: tunggu 1-2 menit, cek tab Actions di GitHub (harus hijau). Merah = klik untuk lihat salah di file mana.
- **Artikel tidak ada di halaman depan tapi ada di /fana/**: wajar. Halaman depan hanya 3 terbaru.
- **Rubrik baru**: tambah blok di `_data/rubrik.yml`, tambah nilai di `.pages.yml`, dan salin folder `fana/` jadi folder baru (ganti isinya).
- **Jalankan di komputer sendiri** (opsional): `bundle install` lalu `bundle exec jekyll serve`. Tidak wajib, GitHub yang build.
