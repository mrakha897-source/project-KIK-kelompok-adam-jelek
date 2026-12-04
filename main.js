const koleksiIde = [
  {
    kategori: "Web", ikon: "web",
    konsep: "struktur HTML, layout, dan aksesibilitas",
    ide: ["Halaman Profil Kreator", "Menu Kafe Digital", "Rak Buku Pribadi", "Situs Acara Sekolah", "Papan Menu Favorit", "Kartu Rencana Liburan", "Kartu Nama Digital", "Katalog Toko Mini", "Portofolio Satu Halaman", "Halaman Tanaman Hias"],
    deskripsi: ["Susun bio, tautan sosial, dan karya pilihan dalam satu halaman.", "Tampilkan menu, harga, dan jam buka dengan hierarki jelas.", "Kelompokkan koleksi buku dengan sampul, genre, dan status baca.", "Buat halaman acara dengan rundown, lokasi, dan formulir RSVP.", "Rangkai menu andalan lengkap dengan foto dan detail bahan.", "Ringkas tujuan, jadwal, dan daftar bawaan dalam satu itinerary.", "Rancang identitas digital dengan tautan kontak yang mudah diakses.", "Susun produk, label harga, dan kategori dalam grid responsif.", "Pamerkan proyek, peran, dan kontak lewat layout satu halaman.", "Atur profil tanaman dengan foto, jadwal siram, dan catatan tumbuh."]
  },
  {
    kategori: "JavaScript", ikon: "javascript",
    konsep: "variabel, event, dan manipulasi DOM",
    ide: ["Kalkulator Tip", "Timer Fokus 25 Menit", "Generator Warna", "Pembuat Kata Sandi", "Penghitung Hari", "Dadu Digital", "Pengingat Minum", "Konverter Suhu", "Penghitung Uang Jajan", "Catatan Tempel Interaktif"],
    deskripsi: ["Hitung tip per orang setelah memasukkan total dan persentase.", "Jalankan sesi fokus, jeda singkat, dan hitung mundur otomatis.", "Acak palet warna lalu salin kode HEX pilihanmu.", "Buat kata sandi dari panjang dan karakter yang dipilih.", "Cari selisih hari antara tanggal sekarang dan target.", "Lempar dadu virtual dan simpan hasil setiap putaran.", "Atur interval minum dan tandai gelas yang sudah diminum.", "Ubah Celsius, Fahrenheit, dan Kelvin saat nilai diketik.", "Catat uang masuk dan keluar untuk melihat sisa uang jajan.", "Tambah, geser, dan hapus catatan yang tersimpan di browser."]
  },
  {
    kategori: "Game", ikon: "game",
    konsep: "logika permainan, skor, dan kondisi menang",
    ide: ["Batu Gunting Kertas", "Snake Mini", "Tebak Angka Rahasia", "Memory Card", "Breakout Satu Layar", "Tic Tac Toe", "Hindari Meteor", "Kuis Kartu Cepat", "Target Klik", "Lompat Si Katak"],
    deskripsi: ["Pilih gerakan, bandingkan hasil, lalu hitung skor ronde.", "Kendalikan ular dengan tombol arah dan kumpulkan makanan.", "Tebak angka tersembunyi lewat petunjuk lebih tinggi atau rendah.", "Balik dua kartu sekaligus dan temukan semua pasangan gambar.", "Pantulkan bola ke balok dan jaga agar tidak jatuh.", "Isi tiga kotak berurutan sebelum lawan menguasai papan.", "Geser pesawat untuk menghindari meteor yang mendekat.", "Jawab pertanyaan sebelum waktu habis dan raih streak tertinggi.", "Klik target yang berpindah dan ukur akurasi tiap putaran.", "Lompati rintangan dengan timing yang tepat untuk bertahan."]
  },
  {
    kategori: "CSS", ikon: "css",
    konsep: "flexbox, grid, transisi, dan desain responsif",
    ide: ["Kartu Profil 3D", "Latar Gradasi Hidup", "Tombol dengan Efek", "Jendela Modal Cantik", "Bar Kemajuan Animasi", "Loader Berputar", "Tab Navigasi", "Notifikasi Melayang", "Kartu Kaca Frosted", "Poster Tipografi CSS"],
    deskripsi: ["Beri kartu profil efek tilt halus yang mengikuti pointer.", "Bangun gradasi bergerak dengan keyframes tanpa gambar.", "Rancang hover, focus, dan pressed state untuk satu tombol.", "Atur overlay, panel dialog, dan transisi masuk yang terukur.", "Isi indikator progres dengan animasi yang menghormati reduced motion.", "Buat indikator loading dari bentuk sederhana dan rotasi CSS.", "Pindahkan state aktif antar tab tanpa menggeser layout.", "Tampilkan toast dengan timer tutup dan animasi singkat.", "Gunakan blur dan transparansi untuk panel dengan kontras terjaga.", "Eksplorasi skala huruf dan susunan poster memakai CSS Grid."]
  },
  {
    kategori: "Python", ikon: "python",
    konsep: "input, loop, fungsi, dan pengolahan data sederhana",
    ide: ["To-do List Terminal", "Pencari Kata dalam Teks", "Kuis Matematika", "Pemecah Tagihan", "Daftar Barang Bawaan", "Penghitung Huruf", "Pengingat Ulang Tahun", "Catatan Stok Barang", "Konverter Satuan", "Kalkulator Tabungan"],
    deskripsi: ["Tambah tugas lewat terminal, tandai selesai, lalu tampilkan daftar.", "Cari kata di file teks dan tampilkan jumlah kemunculannya.", "Buat soal acak, validasi jawaban, dan hitung nilai akhir.", "Bagi total belanja dan pajak secara adil ke beberapa orang.", "Simpan barang bawaan berdasarkan kategori dan status cek.", "Hitung frekuensi huruf serta kata dari masukan pengguna.", "Temukan ulang tahun terdekat dari daftar tanggal yang disimpan.", "Catat barang masuk dan keluar dengan peringatan stok minimum.", "Konversi jarak, berat, dan suhu melalui fungsi terpisah.", "Proyeksikan saldo tabungan dari setoran rutin dan target."]
  },
  {
    kategori: "Data", ikon: "data",
    konsep: "array, visualisasi, dan membaca pola data",
    ide: ["Grafik Cuaca Seminggu", "Pelacak Kebiasaan", "Jurnal Makan Harian", "Statistik Lagu Favorit", "Grafik Langkah Kaki", "Kalender Suasana Hati", "Hasil Polling Kelas", "Daftar Film Ditonton", "Pelacak Jam Tidur", "Ringkasan Pengeluaran"],
    deskripsi: ["Bandingkan suhu harian dalam grafik batang tujuh hari.", "Tandai rutinitas harian dan lihat rangkaian konsistensi mingguan.", "Catat hidangan dan kelompokkan asupan berdasarkan waktu makan.", "Urutkan lagu favorit berdasarkan jumlah pemutaran.", "Plot langkah harian lalu bandingkan dengan target mingguan.", "Warna kalender mengikuti suasana hati yang dicatat setiap hari.", "Hitung suara tiap pilihan dan tampilkan proporsinya dalam grafik.", "Saring daftar tontonan menurut genre dan status selesai.", "Catat waktu tidur untuk melihat durasi istirahat harian.", "Kelompokkan transaksi per kategori dan hitung total bulanan."]
  },
  {
    kategori: "API", ikon: "api",
    konsep: "request HTTP, JSON, dan menampilkan data",
    ide: ["Kartu Fakta Negara", "Galeri Foto Kucing", "Penjelajah Astronomi", "Kutipan Penyemangat", "Kamus Kata Sederhana", "Pencari Resep Acak", "Galeri Seni Publik", "Konverter Kurs Mata Uang", "Pencari Info Podcast", "Pembaca Berita Ringkas"],
    deskripsi: ["Ambil bendera, ibu kota, dan populasi negara dari endpoint publik.", "Muat foto kucing acak dan sediakan tombol untuk memuat ulang.", "Jelajahi gambar astronomi harian beserta keterangan sumbernya.", "Minta kutipan acak dan tampilkan atribusi pembuatnya.", "Cari definisi kata dari API kamus dan tangani hasil kosong.", "Ambil resep acak dengan bahan dan instruksi memasaknya.", "Telusuri koleksi seni publik beserta judul dan nama senimannya.", "Konversi nilai memakai kurs terbaru dari endpoint mata uang.", "Cari acara podcast dan tampilkan judul serta detail episodenya.", "Tampilkan ringkasan berita dari sumber yang dipilih pengguna."]
  },
  {
    kategori: "Kreatif", ikon: "creative",
    konsep: "interaksi, koordinat, dan ekspresi visual",
    ide: ["Piano Tombol Komputer", "Papan Gambar Pixel", "Taman Bunga Generatif", "Pola Geometris Acak", "Buku Mewarnai Mini", "Langit Penuh Bintang", "Mesin Pembuat Beat", "Pembuat Pola Tenun", "Kartu Ucapan Interaktif", "Seni Fraktal Sederhana"],
    deskripsi: ["Petakan tombol keyboard ke nada dan mainkan melodi sederhana.", "Warnai sel pada kanvas pixel lalu ekspor hasil sebagai gambar.", "Atur posisi dan variasi kelopak untuk membentuk bunga digital.", "Susun pola dari bentuk dasar dengan ukuran dan rotasi acak.", "Pilih warna lalu isi area gambar dengan pointer atau sentuhan.", "Tempatkan titik cahaya dan ubah kerapatan bintang di kanvas.", "Rangkai ketukan dalam sequencer kecil berbasis langkah waktu.", "Atur warna benang untuk membuat pola silang berulang.", "Buka kartu untuk menampilkan pesan dengan transisi sederhana.", "Gambar cabang rekursif dan ubah kedalaman bentuk fraktal."]
  },
  {
    kategori: "Logika", ikon: "logic",
    konsep: "algoritma, kondisi, dan pemecahan masalah",
    ide: ["Urutkan Angka Sendiri", "Pemeriksa Palindrom", "Tebak Pola Berikutnya", "Labirin Jalur Terpendek", "Simulasi Kembalian", "Penghitung Luas Bangun", "Pencari Hari dalam Tanggal", "Kalkulator Nilai Rata-rata", "Pembalik Kata", "Pencari Angka Prima"],
    deskripsi: ["Urutkan daftar angka dan tampilkan tiap langkah perbandingan.", "Uji apakah frasa tetap sama saat dibaca dari dua arah.", "Kenali aturan deret angka lalu isi suku yang hilang.", "Cari rute keluar labirin memakai pencarian breadth-first.", "Pilih pecahan uang paling sedikit untuk mengembalikan nominal.", "Hitung luas bangun dari ukuran yang dimasukkan pengguna.", "Tentukan nama hari dengan mengolah tanggal pilihan.", "Hitung rerata nilai dan tampilkan kategori hasil akhirnya.", "Balik urutan karakter tanpa mengubah isi teks asli.", "Periksa pembagi hingga akar kuadrat untuk menguji bilangan prima."]
  },
  {
    kategori: "Produktivitas", ikon: "productivity",
    konsep: "state, penyimpanan lokal, dan kebiasaan produktif",
    ide: ["Daftar Tugas Harian", "Pomodoro dengan Suara", "Perencana Mingguan", "Pelacak Target Kecil", "Jurnal Satu Kalimat", "Kotak Ide Cepat", "Kartu Belajar Spasi", "Daftar Belanja Pintar", "Pengingat Istirahat", "Papan Prioritas 2x2"],
    deskripsi: ["Kelompokkan tugas berdasarkan status dan simpan antar sesi.", "Jalankan fokus dan jeda dengan notifikasi suara yang bisa dimatikan.", "Tarik tugas ke hari pilihan dalam tampilan minggu yang ringkas.", "Pecah target besar menjadi langkah kecil yang dapat dicentang.", "Tulis satu catatan harian dan telusuri entri sebelumnya.", "Simpan ide tanpa kategori lalu rapikan saat ada waktu.", "Jadwalkan ulang kartu yang salah agar muncul lebih cepat.", "Centang barang belanja dan kelompokkan menurut lorong toko.", "Atur jeda kerja berdasarkan interval yang kamu pilih.", "Pisahkan tugas menurut urgensi dan dampaknya dalam empat kuadran."]
  },
  {
    kategori: "UI/UX", ikon: "ui",
    konsep: "hierarki visual, komponen, dan alur pengguna",
    ide: ["Navigasi Bawah Mobile", "Wizard Formulir Bertahap", "Peta Perjalanan Pengguna", "Panel Pengaturan", "Pencarian dengan Saran", "Skeleton Loading", "Pusat Notifikasi", "Panel Filter Produk", "Layar Onboarding", "Kumpulan Komponen Mini"],
    deskripsi: ["Uji label ikon dan state aktif pada navigasi layar kecil.", "Bagi formulir panjang menjadi langkah dengan validasi yang jelas.", "Petakan aksi, pikiran, dan titik friksi dalam sebuah alur.", "Kelompokkan preferensi akun agar mudah dipindai dan diubah.", "Tampilkan saran yang relevan saat pengguna mengetik kueri.", "Buat placeholder konten dengan ukuran yang menyerupai hasil akhir.", "Kelompokkan notifikasi baru dan lama dengan kontrol tandai dibaca.", "Gabungkan filter kategori dan rentang harga dalam satu panel.", "Kenalkan fitur lewat tiga layar dengan indikator kemajuan.", "Dokumentasikan tombol, field, dan badge dengan state konsisten."]
  },
  {
    kategori: "Mobile", ikon: "mobile",
    konsep: "layout mobile-first dan interaksi sentuh",
    ide: ["Pengingat Minum Mobile", "Timer Meditasi Mini", "Penanda Tempat Favorit", "Catatan Uang Saku", "Penyiram Tanaman Terjadwal", "Jurnal Saku Digital", "Senter dengan Slider", "Palet Warna dari Foto", "Checklist Perjalanan", "Widget Status Baterai"],
    deskripsi: ["Catat gelas air dan atur pengingat yang ramah layar kecil.", "Pilih durasi napas lalu ikuti animasi lingkaran yang tenang.", "Simpan lokasi favorit beserta catatan singkat untuk tiap tempat.", "Masukkan pengeluaran cepat dan lihat saldo tersisa hari ini.", "Atur interval siram berbeda untuk tiap tanaman koleksi.", "Tulis entri singkat dengan tanggal dan suasana hati hari itu.", "Geser kontrol untuk mengatur tingkat terang antarmuka senter.", "Unggah foto dan ambil beberapa warna dominan sebagai palet.", "Buat daftar bawaan yang nyaman dicentang dengan satu jempol.", "Tampilkan level baterai dan status pengisian dalam satu widget."]
  }
];

const ikonKategori = {
  web: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
  javascript: '<path d="M7 6h10M7 12h6M7 18h10"/><path d="m15 10 2 2-2 2"/>',
  game: '<path d="M6.5 9h11a4 4 0 0 1 3.8 5.2l-.7 2.2a2 2 0 0 1-3.2 1L14.5 15h-5l-2.9 2.4a2 2 0 0 1-3.2-1l-.7-2.2A4 4 0 0 1 6.5 9Z"/><path d="M8 11v4M6 13h4M16 12h.01M18 14h.01"/>',
  css: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
  python: '<path d="M12 3H8a3 3 0 0 0-3 3v3h8v3H8a3 3 0 0 0-3 3v3h9a3 3 0 0 0 3-3v-3h-5V9h5a3 3 0 0 0 3-3V3h-5"/><path d="M9 6h.01M15 18h.01"/>',
  data: '<path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-6"/><path d="M16 7h3v3"/>',
  api: '<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3c2.2 2.4 3.2 5.4 3.2 9s-1 6.6-3.2 9c-2.2-2.4-3.2-5.4-3.2-9s1-6.6 3.2-9Z"/>',
  creative: '<path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3L12 3Z"/><path d="m19 2 .8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8L19 2Z"/>',
  logic: '<rect x="3" y="4" width="7" height="6" rx="1"/><rect x="14" y="14" width="7" height="6" rx="1"/><path d="M10 7h4a2 2 0 0 1 2 2v5M7 10v4a2 2 0 0 0 2 2h5"/>',
  productivity: '<path d="M8 5h12M8 12h12M8 19h12"/><path d="m3 5 1.5 1.5L7 4M3 12l1.5 1.5L7 11M3 19l1.5 1.5L7 18"/>',
  ui: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  mobile: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M10 5h4M11 18.5h2"/>'
};
const kategori = koleksiIde.map(item => item.kategori);
const semuaProyek = koleksiIde.flatMap((kelompok, kelompokIndex) =>
  kelompok.ide.map((judul, index) => ({
    id: `${kelompok.kategori.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}`,
    judul,
    kategori: kelompok.kategori,
    ikon: kelompok.ikon,
    deskripsi: kelompok.deskripsi[index],
    konsep: kelompok.konsep,
    tingkat: index % 4 === 3 ? "Menengah" : "Pemula",
    nomor: String(kelompokIndex * 10 + index + 1).padStart(3, "0"),
    skill: [kelompok.konsep.split(",")[0], index % 2 === 0 ? "logika dasar" : "eksperimen mandiri"],
    populer: kelompokIndex < 3 && index < 3
  }))
);

const STORAGE = { favorites: "rakit-favorites", recent: "rakit-recent" };
const ambilTersimpan = key => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.warn(`Data ${key} tersimpan tidak dapat dibaca.`, error);
    return [];
  }
};

const state = {
  query: "",
  kategori: "Semua",
  tampilan: "all",
  urutan: "featured",
  favorites: ambilTersimpan(STORAGE.favorites),
  recent: ambilTersimpan(STORAGE.recent),
  jumlahTampil: 24,
  proyekAktif: null
};

const elGrid = document.getElementById("grid");
const elJumlah = document.getElementById("jumlah");
const elKosong = document.getElementById("kosong");
const elPencarian = document.getElementById("search");
const elDialog = document.getElementById("project-dialog");
const tingkatUrutan = { Pemula: 0, Menengah: 1 };

function proyekTerfilter() {
  let daftar = semuaProyek.filter(proyek => {
    const cocokKategori = state.kategori === "Semua" || proyek.kategori === state.kategori;
    const cocokTampilan = state.tampilan === "favorites"
      ? state.favorites.includes(proyek.id)
      : state.tampilan === "recent"
        ? state.recent.includes(proyek.id)
        : true;
    const istilah = `${proyek.judul} ${proyek.kategori} ${proyek.konsep} ${proyek.skill.join(" ")}`.toLocaleLowerCase("id");
    return cocokKategori && cocokTampilan && istilah.includes(state.query.toLocaleLowerCase("id"));
  });

  if (state.urutan === "az") daftar.sort((a, b) => a.judul.localeCompare(b.judul, "id"));
  if (state.urutan === "easy") daftar.sort((a, b) => tingkatUrutan[a.tingkat] - tingkatUrutan[b.tingkat] || a.nomor.localeCompare(b.nomor));
  if (state.urutan === "featured") daftar.sort((a, b) => Number(b.populer) - Number(a.populer) || a.nomor.localeCompare(b.nomor));
  return daftar;
}

function buatKartu(proyek, index) {
  const favorit = state.favorites.includes(proyek.id);
  return `
    <article class="project-card" style="animation-delay:${Math.min(index % 24, 10) * 25}ms">
        <div class="card-art">
          <span class="art-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${ikonKategori[proyek.ikon]}</svg></span>
        <span class="card-number">NO. ${proyek.nomor}</span>
        <button class="favorite-button${favorit ? " is-favorite" : ""}" data-favorite="${proyek.id}" aria-label="${favorit ? "Hapus dari favorit" : "Simpan ke favorit"}" aria-pressed="${favorit}">${favorit
          ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>'
          : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/></svg>'}</button>
      </div>
      <div class="card-body">
        <div class="card-meta"><span>${proyek.kategori}</span><span class="difficulty" data-level="${proyek.tingkat}">${proyek.tingkat}</span></div>
        <h3 class="card-title">${proyek.judul}</h3>
        <p class="card-description">${proyek.deskripsi}</p>
        <div class="card-bottom"><span class="skill-tag">${proyek.skill[0]}</span><button class="card-open" data-open="${proyek.id}" aria-label="Lihat detail ${proyek.judul}">BONGKAR ↗</button></div>
      </div>
    </article>`;
}

function gambarKategori() {
  const tombol = [{ kategori: "Semua", label: "Semua ide" }, ...kategori.map(label => ({ kategori: label, label }))];
  document.getElementById("categories").innerHTML = tombol.map(item => `
    <button class="category-chip${state.kategori === item.kategori ? " is-active" : ""}" data-category="${item.kategori}">${item.label}</button>
  `).join("");
}

function gambarKatalog() {
  const hasil = proyekTerfilter();
  const jumlah = hasil.length;
  const terlihat = hasil.slice(0, state.jumlahTampil);
  elGrid.innerHTML = terlihat.map(buatKartu).join("");
  elJumlah.textContent = String(jumlah);
  document.getElementById("shown-count").textContent = String(terlihat.length);
  document.getElementById("total-count").textContent = String(jumlah);
  elKosong.classList.toggle("hidden", jumlah > 0);
  elGrid.classList.toggle("hidden", jumlah === 0);
  document.getElementById("load-more").classList.toggle("hidden", jumlah <= terlihat.length);
  document.getElementById("favorite-count").textContent = String(state.favorites.length);

  const labelTampilan = state.tampilan === "favorites" ? "FAVORIT" : state.tampilan === "recent" ? "BARU DIBUKA" : "SEMUA IDE";
  const labelKategori = state.kategori === "Semua" ? "" : ` / ${state.kategori.toLocaleUpperCase("id")}`;
  document.getElementById("results-view").textContent = `${labelTampilan}${labelKategori}`;
  document.getElementById("breadcrumb-current").textContent = state.tampilan === "favorites" ? "FAVORIT" : state.tampilan === "recent" ? "BARU DIBUKA" : "JELAJAHI";
  document.querySelectorAll("[data-view]").forEach(tombol => tombol.classList.toggle("is-active", tombol.dataset.view === state.tampilan));
  gambarKategori();
}

function simpan(key, daftar) {
  localStorage.setItem(key, JSON.stringify(daftar));
}

function catatDibuka(proyek) {
  state.recent = [proyek.id, ...state.recent.filter(id => id !== proyek.id)].slice(0, 12);
  simpan(STORAGE.recent, state.recent);
}

function bukaDetail(proyek) {
  state.proyekAktif = proyek;
  catatDibuka(proyek);
  document.getElementById("dialog-art").innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ikonKategori[proyek.ikon]}</svg>`;
  document.getElementById("dialog-tags").innerHTML = `<span>${proyek.kategori}</span><span>${proyek.tingkat}</span>`;
  document.getElementById("dialog-title").textContent = proyek.judul;
  document.getElementById("dialog-description").textContent = proyek.deskripsi;
  document.getElementById("dialog-skills").innerHTML = proyek.skill.map(skill => `<li>${skill}</li>`).join("");
  document.getElementById("dialog-level").textContent = `TINGKAT: ${proyek.tingkat}`;
  elDialog.showModal();
  if (state.tampilan === "recent") gambarKatalog();
}

function pilihProyekAcak() {
  const kandidat = proyekTerfilter();
  if (kandidat.length === 0) {
    state.tampilan = "all";
    state.kategori = "Semua";
    state.query = "";
    elPencarian.value = "";
    gambarKatalog();
    kandidat.push(...semuaProyek);
  }
  bukaDetail(kandidat[Math.floor(Math.random() * kandidat.length)]);
}

function setTampilan(tampilan) {
  state.tampilan = tampilan;
  state.kategori = "Semua";
  state.jumlahTampil = 24;
  gambarKatalog();
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("categories").addEventListener("click", event => {
  const tombol = event.target.closest("[data-category]");
  if (!tombol) return;
  state.kategori = tombol.dataset.category;
  state.tampilan = "all";
  state.jumlahTampil = 24;
  gambarKatalog();
});

document.querySelector(".side-nav").addEventListener("click", event => {
  const tombol = event.target.closest("[data-view]");
  if (tombol) setTampilan(tombol.dataset.view);
});

elPencarian.addEventListener("input", event => {
  state.query = event.target.value.trim();
  state.jumlahTampil = 24;
  gambarKatalog();
});

document.getElementById("sort").addEventListener("change", event => {
  state.urutan = event.target.value;
  state.jumlahTampil = 24;
  gambarKatalog();
});

elGrid.addEventListener("click", event => {
  const tombolFavorit = event.target.closest("[data-favorite]");
  if (tombolFavorit) {
    const id = tombolFavorit.dataset.favorite;
    state.favorites = state.favorites.includes(id)
      ? state.favorites.filter(item => item !== id)
      : [id, ...state.favorites];
    simpan(STORAGE.favorites, state.favorites);
    gambarKatalog();
    return;
  }
  const tombolBuka = event.target.closest("[data-open]");
  if (tombolBuka) {
    const proyek = semuaProyek.find(item => item.id === tombolBuka.dataset.open);
    if (proyek) bukaDetail(proyek);
  }
});

document.getElementById("load-more").addEventListener("click", () => {
  state.jumlahTampil += 24;
  gambarKatalog();
});

function resetFilter() {
  state.query = "";
  state.kategori = "Semua";
  state.tampilan = "all";
  state.urutan = "featured";
  state.jumlahTampil = 24;
  elPencarian.value = "";
  document.getElementById("sort").value = "featured";
  gambarKatalog();
}

document.getElementById("clear-filters").addEventListener("click", resetFilter);
document.getElementById("empty-reset").addEventListener("click", resetFilter);
document.getElementById("random-project").addEventListener("click", pilihProyekAcak);
document.getElementById("daily-open").addEventListener("click", () => bukaDetail(semuaProyek[tanggalIndex]));
document.querySelector(".console-tabs").addEventListener("click", event => {
  const tab = event.target.closest("[data-preview]");
  if (!tab) return;
  const output = tab.dataset.preview === "output";
  document.querySelectorAll(".console-tab").forEach(item => {
    const active = item === tab;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
  });
  document.getElementById("console-content").innerHTML = output
    ? '<div class="mini-output"><span class="mini-output-label">IDEA OF THE DAY</span><strong>Generator Warna</strong><span>Acak palet. Temukan kombinasi.</span><button type="button" class="mini-output-button">COBA IDE <b>↗</b></button></div>'
    : '<p><span class="console-prompt">›</span> npm run dev</p><p class="console-muted">starting playground...</p><p><span class="console-success">✓</span> server ready <span class="console-muted">in 12ms</span></p><p><span class="console-prompt">›</span> <i class="console-cursor"></i></p>';
});
document.getElementById("console-content").addEventListener("click", event => {
  if (event.target.closest(".mini-output-button")) {
    const proyek = semuaProyek.find(item => item.judul === "Generator Warna");
    if (proyek) bukaDetail(proyek);
  }
});
document.getElementById("dialog-close").addEventListener("click", () => elDialog.close());
document.getElementById("dialog-done").addEventListener("click", () => elDialog.close());
elDialog.addEventListener("click", event => {
  if (event.target === elDialog) elDialog.close();
});

document.getElementById("mobile-menu").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("is-open");
});
document.querySelectorAll(".side-nav [data-view]").forEach(button => button.addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("is-open");
}));

document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    elPencarian.focus();
  }
  if (event.key === "Escape") document.getElementById("sidebar").classList.remove("is-open");
});

const sekarang = new Date();
const tanggalIndex = Math.floor(Date.UTC(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate()) / 86400000) % semuaProyek.length;
const proyekHarian = semuaProyek[tanggalIndex];
const pakaiMacShortcut = navigator.platform.toLowerCase().includes("mac");
document.getElementById("shortcut-hint").textContent = pakaiMacShortcut ? "⌘ K" : "Ctrl K";
document.getElementById("copyright-year").textContent = String(sekarang.getFullYear());
document.getElementById("daily-title").textContent = proyekHarian.judul;
document.getElementById("daily-date").textContent = sekarang.toLocaleDateString("id-ID", { day: "2-digit", month: "short" }).toUpperCase();
document.getElementById("today-label").textContent = sekarang.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });

gambarKatalog();
