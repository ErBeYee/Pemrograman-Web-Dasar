// ====== Qty Button =======
const qtyInput = document.getElementById("qtyInput");
document.getElementById("btnPlus").onclick = () => {
  qtyInput.value = parseInt(qtyInput.value) + 1;
};
document.getElementById("btnMinus").onclick = () => {
  if (qtyInput.value > 1) qtyInput.value = parseInt(qtyInput.value) - 1;
};

// ====== Form =======
const form = document.querySelector("form");

// ====== Target tabel =======
const tableBody = document.querySelector("tbody");

// Counter ID otomatis
let currentID = 1; // karena di tabel kamu sudah ada ID 1 & 2

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Ambil nilai input
  let nama = document.getElementById("nama").value;
  let alamat = document.getElementById("alamat").value;
  let menu = document.querySelector("select").value;
  let qty = qtyInput.value;

  if (menu === "1") menu = "Gulai Ikan Sapu sapu";
  if (menu === "2") menu = "Rendang Punuq unta";
  if (menu === "3") menu = "Goreng Kulit kambing";

  // Buat baris tabel
  const row = document.createElement("tr");
  row.innerHTML = `
        <th scope="row">${currentID}</th>
        <td>${nama}</td>
        <td>${alamat}</td>
        <td>${menu}</td>
        <td>${qty}</td>
        <td class="status-bayar text-center">
            <i class="bi bi-x-circle text-danger fs-5"></i>
        </td>
        <td class="aksi-bayar">
            <button class="btn btn-danger btn-sm bayarBtn">
                Bayar <i class="bi bi-cash"></i>
            </button>
        </td>
  `;

  // Masukkan ke tabel
  tableBody.appendChild(row);

  // Tambah ID untuk pesanan berikutnya
  currentID++;

  // Reset Form
  form.reset();
  qtyInput.value = 1;

  // Tambah event untuk tombol Bayar (hanya untuk row baru)
  const bayarBtn = row.querySelector(".bayarBtn");
  bayarBtn.addEventListener("click", function () {
    // Ganti ikon menjadi ceklis hijau
    const statusCell = row.querySelector(".status-bayar");
    statusCell.innerHTML = `<i class="bi bi-check-circle text-success fs-5"></i>`;

    // Hapus tombol Bayar
    row.querySelector(".aksi-bayar").innerHTML = "-";
  });
});
