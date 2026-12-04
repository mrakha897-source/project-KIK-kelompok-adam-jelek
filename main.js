const kartu = [
  { judul: "Card Title 1", deskripsi: "Short description text goes here" },
  { judul: "Card Title 2", deskripsi: "Short description text goes here" },
  { judul: "Card Title 3", deskripsi: "Short description text goes here" },
  { judul: "Card Title 4", deskripsi: "Short description text goes here" },
  { judul: "Card Title 5", deskripsi: "Short description text goes here" },
  { judul: "Card Title 6", deskripsi: "Short description text goes here" },
  { judul: "Card Title 7", deskripsi: "Short description text goes here" },
  { judul: "Card Title 8", deskripsi: "Short description text goes here" },
  { judul: "Card Title 9", deskripsi: "Short description text goes here" }
];
const populer = kartu.slice(0, 3);


function buatKartu(k, kelasTambahan, tinggiGambar) {
  return `
    <article class="bg-kartu rounded-2xl overflow-hidden cursor-pointer
                    transition hover:-translate-y-1 hover:ring-1 hover:ring-neon ${kelasTambahan}">
      <div class="${tinggiGambar} bg-thumb"></div>
      <div class="p-3 flex flex-col gap-1">
        <h3 class="text-[15px] font-semibold text-neon">${k.judul}</h3>
        <p class="text-[13px] text-white">${k.deskripsi}</p>
      </div>
    </article>`;
}

const elPopuler = document.getElementById('populer');
const elGrid = document.getElementById('grid');
const elJumlah = document.getElementById('jumlah');
const elKosong = document.getElementById('kosong');

elPopuler.innerHTML = populer
  .map(k => buatKartu(k, 'snap-start shrink-0 w-[85%] sm:w-[calc((100%-16px)/2)] xl:w-[calc((100%-32px)/3)]', 'h-[88px]'))
  .join('');

function tampilkanGrid(daftar) {
  elGrid.innerHTML = daftar.map(k => buatKartu(k, '', 'h-24')).join('');
  elJumlah.textContent = `${daftar.length} kartu`;
  elKosong.classList.toggle('hidden', daftar.length > 0);
}
tampilkanGrid(kartu);

document.getElementById('search').addEventListener('input', e => {
  const q = e.target.value.toLowerCase().trim();
  tampilkanGrid(kartu.filter(k => (k.judul + ' ' + k.deskripsi).toLowerCase().includes(q)));
});

document.getElementById('prev').onclick = () => elPopuler.scrollBy({ left: -elPopuler.clientWidth / 2 });
document.getElementById('next').onclick = () => elPopuler.scrollBy({ left: elPopuler.clientWidth / 2 });



const sidebar = document.getElementById('sidebar');
const btnBuka = document.getElementById('btn-buka');
const btnTutup = document.getElementById('btn-tutup');
const LEBAR_SIDEBAR = 264; // 248px sidebar + 16px jarak

function aturSidebar(buka) {
  sidebar.style.width = buka ? LEBAR_SIDEBAR + 'px' : '0px';
  sidebar.setAttribute('aria-hidden', String(!buka));
  btnBuka.style.display = buka ? 'none' : '';   // tombol buka hanya saat tertutup
  sidebar.dataset.buka = buka;
}

aturSidebar(window.matchMedia('(min-width: 1024px)').matches);
requestAnimationFrame(() => { sidebar.style.transition = 'width 300ms ease'; });

btnBuka.addEventListener('click', () => aturSidebar(true));
btnTutup.addEventListener('click', () => aturSidebar(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') aturSidebar(false); });

const navItems = document.querySelectorAll('[data-nav]');
navItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    navItems.forEach(n => {
      n.classList.remove('bg-neon/12', 'border-transparent');
      n.classList.add('bg-black', 'border-garis2');
      const bar = n.querySelector('.indikator'); if (bar) bar.remove();
    });
    item.classList.remove('bg-black', 'border-garis2');
    item.classList.add('bg-neon/12', 'border-transparent');
    item.insertAdjacentHTML('afterbegin',
      '<span class="indikator absolute left-0 top-[9px] w-[3px] h-6 rounded-full bg-neon"></span>');
  });
});