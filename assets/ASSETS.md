# Inventaris Aset Visual (`public/assets/`) — Kebun Evolusi: Diorama Kehidupan

Seluruh aset dihasilkan secara deterministik melalui `scripts/generate-textures.mjs` (Node.js + Playwright HTML5 Canvas) dengan gaya *flat-shaded storybook gouache diorama*, palet warna terkunci dari `ART_BIBLE.md`, dan **nol teks/huruf/angka** di dalam gambar.

- **Jumlah Berkas PNG:** 22 berkas (seluruhnya valid PNG, non-korup, > 0 byte)
- **Total Ukuran Aset:** `4.775.024 byte` (`4.55 MB` — di bawah batas maksimal `8 MB` / `8.388.608 byte`)

| No | Nama Berkas | Dimensi | Ukuran (KB) | Ukuran (Byte) | Format / Transparansi | Kegunaan & Peran |
| :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| 1 | `cover.png` | `1280x720` | 508.9 KB | 521,155 | PNG RGB | Ilustrasi sampul Kebun Laboratorium Evolusi untuk layar awal (tanpa teks) |
| 2 | `sky.png` | `2048x1024` | 670.1 KB | 686,198 | PNG RGB (*tileable X*) | Skydome panorama langit pagi cerah (`#DCEFE8` ke `#FBF7EC`), awan gouache, bukit botani jauh |
| 3 | `ground-main.png` | `1024x1024` | 409.2 KB | 419,071 | PNG RGB (*tileable*) | Tekstur tanah rumput sage `#8FB996` berbunga liar halus |
| 4 | `ground-path.png` | `1024x1024` | 195.5 KB | 200,169 | PNG RGB (*tileable*) | Tekstur jalan setapak batu pasir dan kayu hangat `#C9A87C` |
| 5 | `ground-diorama.png` | `1024x1024` | 259.2 KB | 265,412 | PNG RGB | Tekstur lantai batu observasi krem `#DDD5C5` / `#F6F1E3` berpola cincin ilmiah melingkar |
| 6 | `panel-paper.png` | `1024x1024` | 265.7 KB | 272,081 | PNG RGB | Latar perkamen buku cerita krem gading `#F6F1E3` berbingkai daun botani halus untuk `Panel3D` |
| 7 | `portrait-robo.png` | `512x512` | 221.4 KB | 226,704 | PNG RGB | Potret ekspresif **ROBO-EVO** (robot pemandu tenaga surya) untuk crop lingkaran `Panel3D` |
| 8 | `portrait-darma.png` | `512x512` | 219.0 KB | 224,261 | PNG RGB | Potret ekspresif **Prof. Darma** (ahli sejarah teori evolusi & seleksi alam) |
| 9 | `portrait-raka.png` | `512x512` | 216.0 KB | 221,142 | PNG RGB | Potret ekspresif **Dr. Raka** (paleontolog & anatomi perbandingan) |
| 10 | `portrait-nia.png` | `512x512` | 225.5 KB | 230,909 | PNG RGB | Potret ekspresif **Bu Nia** (ahli genetika populasi & Hardy-Weinberg) |
| 11 | `portrait-adi.png` | `512x512` | 219.2 KB | 224,422 | PNG RGB | Potret ekspresif **Pak Adi** (ahli ekologi evolusioner & spesiasi) |
| 12 | `npc-robo.png` | `1024x1024` | 73.3 KB | 75,014 | PNG RGBA (transparan) | Standing sprite cutout **ROBO-EVO** |
| 13 | `npc-darma.png` | `1024x1024` | 61.2 KB | 62,655 | PNG RGBA (transparan) | Standing sprite cutout **Prof. Darma** |
| 14 | `npc-raka.png` | `1024x1024` | 65.9 KB | 67,452 | PNG RGBA (transparan) | Standing sprite cutout **Dr. Raka** |
| 15 | `npc-nia.png` | `1024x1024` | 56.4 KB | 57,760 | PNG RGBA (transparan) | Standing sprite cutout **Bu Nia** |
| 16 | `npc-adi.png` | `1024x1024` | 52.4 KB | 53,625 | PNG RGBA (transparan) | Standing sprite cutout **Pak Adi** |
| 17 | `icon-key.png` | `256x256` | 59.5 KB | 60,937 | PNG RGBA (transparan) | Ikon Kunci Evolusi kristal biru pirus `#4EA8B5` & amber `#E9B44C` |
| 18 | `icon-quest.png` | `256x256` | 62.2 KB | 63,728 | PNG RGBA (transparan) | Ikon penanda misi/eksperimen kompas-bintang geometris di atas kepala NPC |
| 19 | `landmark-teori.png` | `1024x1024` | 207.8 KB | 212,812 | PNG RGB | Fasad pavilion Stasiun 1 (Pohon Variasi & Seleksi Alam) |
| 20 | `landmark-fosil.png` | `1024x1024` | 197.1 KB | 201,819 | PNG RGB | Fasad pavilion Stasiun 2 (Tebing Stratigrafi & Rumah Fosil) |
| 21 | `landmark-genetika.png` | `1024x1024` | 215.9 KB | 221,082 | PNG RGB | Fasad pavilion Stasiun 3 (Laboratorium Populasi & Alel) |
| 22 | `landmark-spesiasi.png` | `1024x1024` | 201.8 KB | 206,616 | PNG RGB | Fasad pavilion Stasiun 4 (Kepulauan Diorama & Burung Finch) |
