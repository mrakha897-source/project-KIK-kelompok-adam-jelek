const projects = [
  {
    id: "dasar-tip", category: "Dasar Python", title: "Kalkulator Tip",
    summary: "Hitung tip dan biaya per orang.", concept: "input, float, perhitungan",
    level: "Pemula", demo: "basic",
    explanation: "Konversi input teks menjadi angka, hitung tip dari persentase, lalu bagi total secara merata.",
    code: `total = float(input("Total belanja: Rp"))
persen = float(input("Tip (%): "))
orang = int(input("Jumlah orang: "))

per_orang = total * (1 + persen / 100) / orang
print(f"Per orang: Rp{per_orang:,.0f}")`
  },
  {
    id: "dasar-suhu", category: "Dasar Python", title: "Konverter Suhu",
    summary: "Ubah Celsius ke Fahrenheit.", concept: "input, float, rumus",
    level: "Pemula", demo: "basic",
    explanation: "Rumus Fahrenheit menggunakan perkalian dan penjumlahan. f-string menyisipkan hasil ke dalam teks.",
    code: `celsius = float(input("Suhu Celsius: "))
fahrenheit = (celsius * 9 / 5) + 32

print(f"{celsius}°C = {fahrenheit:.1f}°F")`
  },
  {
    id: "dasar-kata", category: "Dasar Python", title: "Penghitung Kata",
    summary: "Hitung kata dan karakter dari teks.", concept: "string, split, len",
    level: "Pemula", demo: "basic",
    explanation: "split() memecah kalimat menjadi daftar kata. len() menghitung jumlah item dan karakter.",
    code: `teks = input("Tulis kalimat: ")
kata = teks.split()

print(f"Kata: {len(kata)}")
print(f"Karakter: {len(teks)}")`
  },
  {
    id: "dasar-paritas", category: "Dasar Python", title: "Cek Ganjil Genap",
    summary: "Tentukan paritas sebuah bilangan.", concept: "int, modulo, kondisi",
    level: "Pemula", demo: "basic",
    explanation: "Operator modulo (%) mengambil sisa pembagian. Sisa nol berarti bilangan genap.",
    code: `angka = int(input("Masukkan bilangan: "))

if angka % 2 == 0:
    print("Genap")
else:
    print("Ganjil")`
  },
  {
    id: "dasar-kuis", category: "Dasar Python", title: "Kuis Pilihan Ganda",
    summary: "Periksa jawaban dan hitung skor.", concept: "input, kondisi, skor",
    level: "Pemula", demo: "basic",
    explanation: "Jawaban pengguna dibandingkan dengan kunci. Kondisi menentukan umpan balik dan nilai.",
    code: `jawaban = input("Ibu kota Jepang? ").strip().lower()
skor = 0

if jawaban == "tokyo":
    skor += 1
    print("Benar")
else:
    print("Belum tepat")

print(f"Skor: {skor}/1")`
  },
  {
    id: "auto-berkas", category: "Automasi", title: "Pengelola Nama Berkas",
    summary: "Buat nama berkas konsisten dengan pathlib.", concept: "pathlib, path, rename",
    level: "Menengah", demo: "automation",
    explanation: "Path memisahkan nama, ekstensi, dan folder. Buat nama tujuan terlebih dahulu sebelum mengganti nama berkas.",
    code: `from pathlib import Path

berkas = Path("laporan-lama.txt")
tujuan = berkas.with_name("laporan-2026.txt")

if berkas.exists() and not tujuan.exists():
    berkas.rename(tujuan)
    print(f"Nama baru: {tujuan.name}")`
  },
  {
    id: "auto-folder", category: "Automasi", title: "Ringkasan Folder",
    summary: "Kelompokkan berkas berdasarkan ekstensi.", concept: "pathlib, glob, dictionary",
    level: "Mahir", demo: "automation",
    explanation: "iterdir() membaca isi folder. Dictionary menyimpan penghitung untuk setiap ekstensi.",
    code: `from pathlib import Path
from collections import Counter

folder = Path("dokumen")
ekstensi = Counter(
    berkas.suffix.lower()
    for berkas in folder.iterdir()
    if berkas.is_file()
)

print(ekstensi)`
  },
  {
    id: "auto-csv", category: "Automasi", title: "Baca Berkas CSV",
    summary: "Ambil baris dan kolom dari CSV.", concept: "csv, DictReader, loop",
    level: "Pemula", demo: "automation",
    explanation: "DictReader membaca setiap baris sebagai dictionary dengan nama kolom sebagai kunci.",
    code: `import csv

with open("pesanan.csv", newline="", encoding="utf-8") as berkas:
    for baris in csv.DictReader(berkas):
        print(baris["nama"], baris["jumlah"])`
  },
  {
    id: "auto-laporan", category: "Automasi", title: "Buat Laporan Teks",
    summary: "Simpan ringkasan ke berkas baru.", concept: "open, encoding, write",
    level: "Pemula", demo: "automation",
    explanation: "Mode tulis membuat atau mengganti berkas. with memastikan berkas ditutup setelah proses selesai.",
    code: `ringkasan = "Pesanan hari ini: 24"

with open("ringkasan.txt", "w", encoding="utf-8") as berkas:
    berkas.write(ringkasan)

print("Laporan tersimpan")`
  },
  {
    id: "auto-backup", category: "Automasi", title: "Salin Cadangan",
    summary: "Salin berkas dan pertahankan metadatanya.", concept: "shutil, pathlib, salin berkas",
    level: "Menengah", demo: "automation",
    explanation: "copy2() menyalin isi dan metadata ke folder tujuan. Pastikan folder cadangan sudah tersedia.",
    code: `from pathlib import Path
from shutil import copy2

sumber = Path("data/laporan.csv")
tujuan = Path("cadangan/laporan.csv")

if sumber.exists():
    copy2(sumber, tujuan)
    print(f"Cadangan dibuat: {tujuan}")`
  },
  {
    id: "data-rata", category: "Data Science", title: "Rata-rata Nilai",
    summary: "Ringkas kumpulan nilai dengan statistics.", concept: "list, statistics, mean",
    level: "Pemula", demo: "data",
    explanation: "mean() menghitung rata-rata aritmetika. Data disimpan sebagai list angka yang dapat diperbarui.",
    code: `from statistics import mean

nilai = [82, 91, 77, 88, 95]
rata_rata = mean(nilai)

print(f"Rata-rata: {rata_rata:.1f}")`
  },
  {
    id: "data-statistik", category: "Data Science", title: "Statistik Dataset",
    summary: "Cari median, nilai minimum, dan maksimum.", concept: "statistics, median, min, max",
    level: "Pemula", demo: "data",
    explanation: "median() mencari nilai tengah. min() dan max() menunjukkan rentang data.",
    code: `from statistics import median

pengukuran = [14, 11, 19, 17, 12]

print(f"Median: {median(pengukuran)}")
print(f"Rentang: {min(pengukuran)}–{max(pengukuran)}")`
  },
  {
    id: "data-grafik", category: "Data Science", title: "Grafik Penjualan",
    summary: "Visualisasikan data mingguan dengan Matplotlib.", concept: "matplotlib, plot, label",
    level: "Menengah", demo: "data",
    explanation: "plot() menggambar nilai sebagai garis. Label sumbu memberi konteks pada grafik.",
    code: `import matplotlib.pyplot as plt

hari = ["Sen", "Sel", "Rab", "Kam", "Jum"]
penjualan = [12, 18, 15, 23, 20]

plt.plot(hari, penjualan, marker="o")
plt.title("Penjualan Mingguan")
plt.ylabel("Jumlah pesanan")
plt.show()`
  },
  {
    id: "data-filter", category: "Data Science", title: "Filter Data Transaksi",
    summary: "Bersihkan, filter, dan rangkum transaksi dengan Pandas.", concept: "pandas, DataFrame, filter",
    level: "Expert", demo: "data",
    explanation: "Ubah tanggal dan nominal ke format yang tepat, buang data yang tidak lengkap, lalu rangkum transaksi per bulan.",
    code: `import pandas as pd

transaksi = pd.read_csv("transaksi.csv", parse_dates=["tanggal"])
transaksi["total"] = pd.to_numeric(transaksi["total"], errors="coerce")
bersih = transaksi.dropna(subset=["tanggal", "total"])
terpilih = bersih.loc[bersih["total"] >= 100000].copy()

terpilih["bulan"] = terpilih["tanggal"].dt.to_period("M")
ringkasan = (
    terpilih.groupby("bulan", as_index=False)["total"]
    .sum()
    .sort_values("total", ascending=False)
)
print(ringkasan)`
  },
  {
    id: "data-korelasi", category: "Data Science", title: "Korelasi Dua Variabel",
    summary: "Ukur hubungan antara dua kolom data.", concept: "pandas, korelasi, analisis",
    level: "Mahir", demo: "data",
    explanation: "corr() menghitung korelasi numerik. Nilai mendekati 1 menunjukkan hubungan positif yang kuat.",
    code: `import pandas as pd

data = pd.read_csv("belajar.csv")
korelasi = data["jam_belajar"].corr(data["nilai"])

print(f"Korelasi: {korelasi:.2f}")`
  },
  {
    id: "logika-tebak", category: "Logika & Algoritma", title: "Tebak Angka",
    summary: "Cari angka rahasia lewat petunjuk.", concept: "random, while, kondisi",
    level: "Pemula", demo: "logic",
    explanation: "randint() memilih angka dalam rentang tertutup. Loop berlanjut hingga tebakan sama dengan angka rahasia.",
    code: `from random import randint

rahasia = randint(1, 10)
tebakan = int(input("Tebak angka 1–10: "))

if tebakan == rahasia:
    print("Tepat")
elif tebakan < rahasia:
    print("Terlalu kecil")
else:
    print("Terlalu besar")`
  },
  {
    id: "logika-prima", category: "Logika & Algoritma", title: "Pengecek Bilangan Prima",
    summary: "Uji faktor pembagi sampai akar angka.", concept: "range, modulo, fungsi",
    level: "Mahir", demo: "logic",
    explanation: "Cukup periksa pembagi hingga akar kuadrat angka. Jika ada sisa nol, angka bukan prima.",
    code: `def prima(angka):
    if angka < 2:
        return False
    for pembagi in range(2, int(angka ** 0.5) + 1):
        if angka % pembagi == 0:
            return False
    return True

print(prima(29))`
  },
  {
    id: "logika-urut", category: "Logika & Algoritma", title: "Urutkan Angka",
    summary: "Urutkan input angka dari kecil ke besar.", concept: "split, map, sorted",
    level: "Pemula", demo: "logic",
    explanation: "map() mengubah setiap potongan teks menjadi integer. sorted() menghasilkan urutan baru.",
    code: `teks = input("Masukkan angka, pisahkan dengan koma: ")
angka = [int(item) for item in teks.split(",")]

print(sorted(angka))`
  },
  {
    id: "logika-palindrom", category: "Logika & Algoritma", title: "Pemeriksa Palindrom",
    summary: "Periksa teks yang sama dari dua arah.", concept: "string, slicing, kondisi",
    level: "Menengah", demo: "logic",
    explanation: "Slicing [::-1] membalik urutan karakter. Normalisasi mengabaikan spasi dan huruf besar.",
    code: `teks = input("Masukkan kata: ")
normal = teks.replace(" ", "").lower()

if normal == normal[::-1]:
    print("Palindrom")
else:
    print("Bukan palindrom")`
  },
  {
    id: "logika-fibonacci", category: "Logika & Algoritma", title: "Deret Fibonacci",
    summary: "Bangun deret dengan nilai sebelumnya.", concept: "loop, assignment, list",
    level: "Menengah", demo: "logic",
    explanation: "Dua variabel menyimpan angka terakhir. Setiap iterasi menjumlahkannya untuk mendapat angka berikutnya.",
    code: `jumlah = int(input("Jumlah angka: "))
a, b = 0, 1
deret = []

for _ in range(jumlah):
    deret.append(a)
    a, b = b, a + b

print(deret)`
  },
  {
    id: "script-todo", category: "Scripting", title: "To-do Terminal",
    summary: "Tambah dan tampilkan daftar tugas.", concept: "list, append, loop",
    level: "Pemula", demo: "script",
    explanation: "List menampung beberapa tugas. append() menambah item, lalu loop menampilkan semua isinya.",
    code: `tugas = []
tugas.append(input("Tugas baru: "))

for nomor, item in enumerate(tugas, start=1):
    print(f"{nomor}. {item}")`
  },
  {
    id: "script-password", category: "Scripting", title: "Generator Kata Sandi",
    summary: "Buat kata sandi acak dengan secrets.", concept: "secrets, string, loop",
    level: "Menengah", demo: "script",
    explanation: "secrets memilih karakter secara aman untuk kebutuhan sandi. Panjang hasil dapat diatur.",
    code: `import secrets
import string

karakter = string.ascii_letters + string.digits
sandi = "".join(
    secrets.choice(karakter) for _ in range(16)
)

print(sandi)`
  },
  {
    id: "script-expense", category: "Scripting", title: "Ringkasan Pengeluaran",
    summary: "Jumlahkan transaksi berdasarkan kategori.", concept: "dictionary, sum, loop",
    level: "Menengah", demo: "script",
    explanation: "Dictionary mengelompokkan nominal berdasarkan kategori. sum() menjumlahkan semua nilai transaksi.",
    code: `pengeluaran = {
    "makan": [25000, 32000],
    "transportasi": [12000, 18000],
}

for kategori, nominal in pengeluaran.items():
    print(kategori, sum(nominal))`
  },
  {
    id: "script-reminder", category: "Scripting", title: "Pengingat Tugas",
    summary: "Hitung sisa hari menuju tenggat.", concept: "datetime, date, selisih",
    level: "Menengah", demo: "script",
    explanation: "date.fromisoformat() membaca tanggal ISO. Pengurangan dua tanggal menghasilkan selisih hari.",
    code: `from datetime import date

tenggat = date.fromisoformat("2026-12-20")
sisa_hari = (tenggat - date.today()).days

print(f"Sisa {sisa_hari} hari")`
  },
  {
    id: "script-log", category: "Scripting", title: "Analisis Log",
    summary: "Kelompokkan tingkat log dan temukan baris error.", concept: "re, Counter, pathlib",
    level: "Expert", demo: "script",
    explanation: "Regex mengenali level log, Counter merangkum frekuensi, dan nomor baris memudahkan penelusuran error.",
    code: `from collections import Counter
from pathlib import Path
import re

pola_level = re.compile(r"\\b(DEBUG|INFO|WARNING|ERROR|CRITICAL)\\b")
jumlah_level = Counter()
baris_error = []

with Path("aplikasi.log").open(encoding="utf-8") as log:
    for nomor, baris in enumerate(log, start=1):
        cocok = pola_level.search(baris)
        if not cocok:
            continue

        level = cocok.group(1)
        jumlah_level[level] += 1
        if level in {"ERROR", "CRITICAL"}:
            baris_error.append((nomor, baris.rstrip()))

print(dict(jumlah_level))
for nomor, pesan in baris_error:
    print(f"{nomor}: {pesan}")`
  }
];

const categories = [...new Set(projects.map(project => project.category))];
const projectIds = new Set(projects.map(project => project.id));
const difficultyRank = { Pemula: 0, Menengah: 1, Mahir: 2, Expert: 3 };
const difficultyClass = {
  Pemula: "difficulty-beginner",
  Menengah: "difficulty-intermediate",
  Mahir: "difficulty-advanced",
  Expert: "difficulty-expert"
};
const storageKeys = { favorites: "rakit-favorites", recent: "rakit-recent" };

function readStorage(key) {
  try {
    const stored = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(stored) ? stored.filter(id => projectIds.has(id)) : [];
  } catch (error) {
    console.warn(`Data ${key} tidak dapat dibaca.`, error);
    return [];
  }
}

const state = {
  query: "",
  category: "Semua",
  view: "all",
  sort: "featured",
  favorites: readStorage(storageKeys.favorites),
  recent: readStorage(storageKeys.recent),
  visibleCount: 12,
  activeProject: null
};

const grid = document.getElementById("grid");
const dialog = document.getElementById("project-dialog");
const searchInput = document.getElementById("search");
const preview = document.getElementById("dialog-preview");
let secretNumber = 7;
let todoItems = [];

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Data ${key} tidak dapat disimpan.`, error);
  }
}

function applyTheme(theme, persist = false) {
  const selected = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = selected;
  const next = selected === "dark" ? "terang" : "gelap";
  const toggle = document.getElementById("theme-toggle");
  toggle.setAttribute("aria-label", `Ganti ke tema ${next}`);
  toggle.title = `Ganti ke tema ${next}`;
  document.querySelector('meta[name="theme-color"]').content = selected === "dark" ? "#0C0C0C" : "#F8F9FA";
  if (persist) {
    try {
      localStorage.setItem("rakit-theme", selected);
    } catch (error) {
      console.warn("Preferensi tema tidak dapat disimpan.", error);
    }
  }
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function highlightPython(code) {
  const tokens = /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)\b|\b(?:print|input|len|range|sum|min|max|sorted|enumerate|zip|float|int|str|list|dict|set|open|round|abs|any|all|map|filter)\b|\b\d+(?:\.\d+)?\b)/g;
  return code.split(tokens).map((token, index) => {
    if (index % 2 === 0) return escapeHtml(token);
    let className = "code-builtin";
    if (token.startsWith("#")) className = "code-comment";
    else if (/^["']/.test(token)) className = "code-string";
    else if (/^\d/.test(token)) className = "code-number";
    else if (/^(False|None|True|and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)$/.test(token)) className = "code-keyword";
    return `<span class="${className}">${escapeHtml(token)}</span>`;
  }).join("");
}

function filteredProjects() {
  const query = state.query.toLocaleLowerCase("id");
  const matches = projects.filter(project => {
    const matchesCategory = state.category === "Semua" || project.category === state.category;
    const matchesView = state.view === "favorites"
      ? state.favorites.includes(project.id)
      : state.view === "recent" ? state.recent.includes(project.id) : true;
    const searchable = `${project.title} ${project.category} ${project.summary} ${project.concept}`.toLocaleLowerCase("id");
    return matchesCategory && matchesView && searchable.includes(query);
  });
  if (state.view === "recent") {
    const recentRank = new Map(state.recent.map((id, index) => [id, index]));
    matches.sort((a, b) => (recentRank.get(a.id) ?? Infinity) - (recentRank.get(b.id) ?? Infinity));
  }
  if (state.sort === "az") matches.sort((a, b) => a.title.localeCompare(b.title, "id"));
  if (state.sort === "easy") matches.sort((a, b) => difficultyRank[a.level] - difficultyRank[b.level] || a.title.localeCompare(b.title, "id"));
  return matches;
}

function renderCard(project, index) {
  const favorite = state.favorites.includes(project.id);
  return `<article class="project-card" data-project="${project.id}" tabindex="0" aria-label="Buka ${escapeHtml(project.title)}" style="animation-delay:${Math.min(index, 8) * 25}ms">
    <div class="card-art">
      <span class="art-icon" aria-hidden="true">Py</span>
      <span class="card-number">${String(index + 1).padStart(2, "0")}</span>
      <button class="favorite-button${favorite ? " is-favorite" : ""}" type="button" data-favorite="${project.id}" aria-label="${favorite ? "Hapus dari favorit" : "Simpan ke favorit"}" aria-pressed="${favorite}">${favorite ? "♥" : "♡"}</button>
    </div>
    <div class="card-body">
      <div class="card-meta"><span>${project.category}</span><span class="difficulty-badge ${difficultyClass[project.level]}">${project.level}</span></div>
      <h3 class="card-title">${escapeHtml(project.title)}</h3>
      <p class="card-description">${escapeHtml(project.summary)}</p>
      <div class="card-bottom"><span class="skill-tag">${escapeHtml(project.concept)}</span><button class="card-open" type="button" data-open="${project.id}">Buka proyek <span>↗</span></button></div>
    </div>
  </article>`;
}

function renderCategories() {
  const items = ["Semua", ...categories];
  document.getElementById("categories").innerHTML = items.map(category =>
    `<button class="category-chip${state.category === category ? " is-active" : ""}" type="button" data-category="${category}">${category}</button>`
  ).join("");
}

function renderCatalog() {
  const matches = filteredProjects();
  const visible = matches.slice(0, state.visibleCount);
  grid.innerHTML = visible.map(renderCard).join("");
  document.getElementById("jumlah").textContent = String(matches.length);
  document.getElementById("project-count").textContent = String(projects.length);
  document.getElementById("shown-count").textContent = String(visible.length);
  document.getElementById("total-count").textContent = String(matches.length);
  document.getElementById("favorite-count").textContent = String(state.favorites.length);
  document.getElementById("kosong").classList.toggle("hidden", matches.length > 0);
  grid.classList.toggle("hidden", matches.length === 0);
  document.getElementById("load-more").classList.toggle("hidden", visible.length >= matches.length);
  document.getElementById("results-view").textContent =
    `${state.view === "favorites" ? "FAVORIT" : state.view === "recent" ? "BARU DIBUKA" : "SEMUA PROYEK"}${state.category === "Semua" ? "" : ` / ${state.category.toLocaleUpperCase("id")}`}`;
  document.querySelectorAll("[data-view]").forEach(button => button.classList.toggle("is-active", button.dataset.view === state.view));
  renderCategories();
}

function createPreview(project) {
  if (project.demo === "basic") {
    return `<div class="demo-card">
      <span class="demo-kicker">DASAR PYTHON</span>
      <label class="demo-field">Nilai <input id="demo-value" type="number" value="120000"></label>
      <label class="demo-field">Persentase <input id="demo-percent" type="number" value="10"></label>
      <button class="demo-button" type="button" data-demo-action="basic">Jalankan contoh</button>
      <p class="demo-result" id="demo-result" aria-live="polite">Masukkan nilai untuk mulai.</p>
    </div>`;
  }
  if (project.demo === "automation") {
    return `<div class="demo-card">
      <span class="demo-kicker">AUTOMASI BERKAS</span>
      <label class="demo-field">Nama berkas <input id="demo-file" type="text" value="laporan-final.csv"></label>
      <button class="demo-button" type="button" data-demo-action="automation">Pratinjau nama</button>
      <p class="demo-result" id="demo-result" aria-live="polite">Nama tujuan akan tampil di sini.</p>
    </div>`;
  }
  if (project.demo === "data") {
    return `<div class="demo-card demo-center">
      <span class="demo-kicker">DATA SCIENCE</span>
      <div class="demo-chart"><span class="demo-bar" id="demo-bar" style="height:58%"></span></div>
      <label class="demo-field demo-range">Nilai data <input id="demo-value" type="range" min="10" max="100" value="58"><output id="demo-result">58</output></label>
    </div>`;
  }
  if (project.demo === "logic") {
    return `<div class="demo-card demo-center">
      <span class="demo-kicker">TEBAK ANGKA · 1—10</span>
      <label class="demo-field">Tebakan <input id="demo-guess" type="number" min="1" max="10" value="5"></label>
      <button class="demo-button" type="button" data-demo-action="guess">Periksa</button>
      <p class="demo-result" id="demo-result" aria-live="polite">Masukkan tebakan.</p>
    </div>`;
  }
  return `<div class="demo-card">
    <span class="demo-kicker">PYTHON SCRIPT</span>
    <label class="demo-field">Tugas baru <input id="demo-task" type="text" placeholder="Contoh: baca dokumentasi"></label>
    <button class="demo-button" type="button" data-demo-action="script">Tambah tugas</button>
    <ul class="demo-list" id="demo-list"></ul>
    <p class="demo-result" id="demo-result" aria-live="polite">0 tugas</p>
  </div>`;
}

function showProject(project) {
  state.activeProject = project;
  state.recent = [project.id, ...state.recent.filter(id => id !== project.id)].slice(0, 12);
  saveStorage(storageKeys.recent, state.recent);
  secretNumber = Math.floor(Math.random() * 10) + 1;
  todoItems = [];
  document.getElementById("dialog-tags").innerHTML = `<span>${escapeHtml(project.category)}</span><span class="difficulty-badge ${difficultyClass[project.level]}">${escapeHtml(project.level)}</span>`;
  document.getElementById("dialog-title").textContent = project.title;
  document.getElementById("dialog-description").textContent = project.summary;
  document.getElementById("dialog-explanation-title").textContent = project.concept;
  document.getElementById("dialog-explanation").textContent = project.explanation;
  document.getElementById("dialog-skills").innerHTML = project.concept.split(", ").map(item => `<li>${escapeHtml(item)}</li>`).join("");
  document.getElementById("dialog-level").textContent = project.level;
  document.getElementById("preview-label").textContent = project.category.toLocaleUpperCase("id");
  preview.innerHTML = createPreview(project);
  document.getElementById("dialog-code").innerHTML = highlightPython(project.code);
  document.getElementById("copy-status").textContent = "";
  dialog.showModal();
  document.documentElement.classList.add("modal-open");
  document.body.classList.add("modal-open");
  if (state.view === "recent") renderCatalog();
}

function runPreview(event) {
  if (event.target.id === "demo-value" && state.activeProject.demo === "data") {
    document.getElementById("demo-bar").style.height = `${event.target.value}%`;
    document.getElementById("demo-result").textContent = event.target.value;
    return;
  }
  const button = event.target.closest("[data-demo-action]");
  if (!button) return;
  const result = document.getElementById("demo-result");

  if (button.dataset.demoAction === "basic") {
    const value = Number(document.getElementById("demo-value").value) || 0;
    const percent = Number(document.getElementById("demo-percent").value) || 0;
    result.textContent = `Hasil: ${(value * (1 + percent / 100)).toLocaleString("id-ID")}`;
  } else if (button.dataset.demoAction === "automation") {
    const filename = document.getElementById("demo-file").value.trim();
    result.textContent = filename ? `Tujuan: ${filename.replace(/\s+/g, "-").toLowerCase()}` : "Masukkan nama berkas.";
  } else if (button.dataset.demoAction === "guess") {
    const guess = Number(document.getElementById("demo-guess").value);
    result.textContent = guess === secretNumber ? "Tepat!" : guess < secretNumber ? "Terlalu kecil." : "Terlalu besar.";
  } else if (button.dataset.demoAction === "script") {
    const input = document.getElementById("demo-task");
    const task = input.value.trim();
    if (!task) {
      result.textContent = "Tulis tugas sebelum menambahkannya.";
      return;
    }
    todoItems.push(task);
    document.getElementById("demo-list").innerHTML = todoItems.map(item => `<li>${escapeHtml(item)}</li>`).join("");
    result.textContent = `${todoItems.length} tugas`;
    input.value = "";
    input.focus();
  }
}

async function copyCode() {
  const status = document.getElementById("copy-status");
  const code = document.getElementById("dialog-code").textContent;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(code);
    } else {
      const temporary = document.createElement("textarea");
      temporary.value = code;
      temporary.setAttribute("readonly", "");
      temporary.style.position = "fixed";
      temporary.style.opacity = "0";
      document.body.appendChild(temporary);
      temporary.select();
      const copied = document.execCommand("copy");
      temporary.remove();
      if (!copied) throw new Error("Perintah salin tidak berhasil.");
    }
    status.textContent = "Berhasil disalin.";
    status.classList.remove("is-error");
  } catch (error) {
    console.error("Kode Python tidak dapat disalin.", error);
    status.textContent = "Gagal menyalin. Pilih kode lalu salin.";
    status.classList.add("is-error");
  }
}

function setView(view) {
  state.view = view;
  state.category = "Semua";
  state.visibleCount = 12;
  renderCatalog();
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
}

function resetFilters() {
  state.query = "";
  state.category = "Semua";
  state.view = "all";
  state.sort = "featured";
  state.visibleCount = 12;
  searchInput.value = "";
  document.getElementById("sort").value = "featured";
  renderCatalog();
}

applyTheme(document.documentElement.dataset.theme);
document.getElementById("theme-toggle").addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark", true);
});
document.getElementById("categories").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  state.visibleCount = 12;
  renderCatalog();
});
document.querySelector(".side-nav").addEventListener("click", event => {
  const button = event.target.closest("[data-view]");
  if (button) setView(button.dataset.view);
});
searchInput.addEventListener("input", () => {
  state.query = searchInput.value.trim();
  state.visibleCount = 12;
  renderCatalog();
});
document.getElementById("sort").addEventListener("change", event => {
  state.sort = event.target.value;
  state.visibleCount = 12;
  renderCatalog();
});
grid.addEventListener("click", event => {
  const favoriteButton = event.target.closest("[data-favorite]");
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    state.favorites = state.favorites.includes(id)
      ? state.favorites.filter(item => item !== id)
      : [id, ...state.favorites];
    saveStorage(storageKeys.favorites, state.favorites);
    renderCatalog();
    return;
  }
  const card = event.target.closest("[data-project]");
  if (!card) return;
  const project = projects.find(item => item.id === card.dataset.project);
  if (project) showProject(project);
});
grid.addEventListener("keydown", event => {
  if (event.target !== event.currentTarget && event.target.closest("button")) return;
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest("[data-project]");
  if (!card) return;
  event.preventDefault();
  const project = projects.find(item => item.id === card.dataset.project);
  if (project) showProject(project);
});
document.getElementById("load-more").addEventListener("click", () => {
  state.visibleCount += 12;
  renderCatalog();
});
document.getElementById("clear-filters").addEventListener("click", resetFilters);
document.getElementById("empty-reset").addEventListener("click", resetFilters);
document.getElementById("random-project").addEventListener("click", () => {
  const options = filteredProjects();
  showProject(options[Math.floor(Math.random() * options.length)] || projects[0]);
});
document.getElementById("daily-open").addEventListener("click", () => {
  showProject(dailyProject);
});
document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
document.getElementById("dialog-done").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => {
  document.documentElement.classList.remove("modal-open");
  document.body.classList.remove("modal-open");
});
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});
preview.addEventListener("click", runPreview);
preview.addEventListener("input", runPreview);
document.getElementById("copy-code").addEventListener("click", copyCode);
document.getElementById("mobile-menu").addEventListener("click", () => {
  const sidebar = document.getElementById("sidebar");
  const isOpen = sidebar.classList.toggle("is-open");
  document.getElementById("mobile-menu").setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
  document.getElementById("mobile-menu").setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".side-nav [data-view]").forEach(button => button.addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("is-open");
  document.getElementById("mobile-menu").setAttribute("aria-label", "Buka navigasi");
  document.getElementById("mobile-menu").setAttribute("aria-expanded", "false");
}));
document.querySelector(".console-tabs").addEventListener("click", event => {
  const tab = event.target.closest("[data-preview]");
  if (!tab) return;
  document.querySelectorAll(".console-tab").forEach(item => {
    const active = item === tab;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
  });
  document.getElementById("console-content").innerHTML = tab.dataset.preview === "output"
    ? "<p><span class=\"console-success\">16.0</span></p><p class=\"console-muted\">Rata-rata nilai</p>"
    : "<p><span class=\"console-prompt\">&gt;&gt;&gt;</span> nilai = [12, 16, 20]</p><p><span class=\"console-prompt\">&gt;&gt;&gt;</span> sum(nilai) / len(nilai)</p><p><span class=\"console-success\">16.0</span></p>";
});
document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") {
    document.getElementById("sidebar").classList.remove("is-open");
    document.getElementById("mobile-menu").setAttribute("aria-label", "Buka navigasi");
    document.getElementById("mobile-menu").setAttribute("aria-expanded", "false");
    if (dialog.open) dialog.close();
  }
});

const today = new Date();
const localDateKey = today.getFullYear() * 372 + (today.getMonth() + 1) * 31 + today.getDate();
const dailyIndex = ((localDateKey % projects.length) + projects.length) % projects.length;
const dailyProject = projects[dailyIndex];
document.getElementById("shortcut-hint").textContent = navigator.platform.toLowerCase().includes("mac") ? "⌘ K" : "Ctrl K";
document.getElementById("copyright-year").textContent = String(today.getFullYear());
document.getElementById("daily-title").textContent = dailyProject.title;
document.getElementById("daily-date").textContent = today.toLocaleDateString("id-ID", { day: "2-digit", month: "short" }).toUpperCase();
document.getElementById("today-label").textContent = today.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long" });
renderCatalog();
