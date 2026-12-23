const cari = document.getElementById('cari');
const chips = document.querySelectorAll('.chip');
const kartu = document.querySelectorAll('.item');
const kosong = document.getElementById('kosong');
let kategori = 'semua';

// Pencarian + filter kategori (kartu dan jadwal ikut tersaring)
function saring() {
  const kata = cari.value.trim().toLowerCase();
  let jumlah = 0;

  kartu.forEach(card => {
    const baris = document.querySelector(`tr[data-id="${card.dataset.id}"]`);
    const teks = (card.textContent + ' ' + baris.textContent).toLowerCase();
    const cocok = (kategori === 'semua' || card.dataset.kategori === kategori) && teks.includes(kata);

    card.hidden = !cocok;
    baris.hidden = !cocok;
    if (cocok) baris.classList.toggle('genap', ++jumlah % 2 === 0);
  });

  kosong.hidden = jumlah > 0;
  document.querySelector('.kartu').hidden = jumlah === 0;
  document.querySelector('.jadwal').hidden = jumlah === 0;
}

cari.addEventListener('input', saring);

chips.forEach(chip => chip.addEventListener('click', () => {
  kategori = chip.dataset.filter;
  chips.forEach(c => {
    c.classList.toggle('aktif', c === chip);
    c.setAttribute('aria-pressed', c === chip);
  });
  saring();
}));

// Formulir minat (simulasi, data tidak dikirim ke server)
const form = document.getElementById('form');
const statusForm = document.getElementById('status');

function tampilkan(teks, jenis) {
  statusForm.textContent = teks;
  statusForm.className = 'pesan ' + jenis;
  statusForm.hidden = false;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const kolom = [...form.querySelectorAll('input, select, textarea')];
  const salah = kolom.find(el => !el.value.trim() || !el.checkValidity());

  if (salah) {
    tampilkan('Lengkapi semua kolom dengan benar.', 'gagal');
    salah.focus();
    return;
  }
  tampilkan('Terima kasih, minatmu sudah dicatat.', 'berhasil');
  form.reset();
});

// Teks pilihan topik lebih pendek di HP, sesuai desain
const hp = window.matchMedia('(max-width: 600px)');
function aturOpsi() {
  document.getElementById('opsi-awal').textContent = hp.matches
    ? 'Pilih topik'
    : 'Pilih: Pendaftaran / Kolaborasi / Informasi jadwal';
}
hp.addEventListener('change', aturOpsi);

aturOpsi();
saring();