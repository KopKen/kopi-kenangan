let pesanan = JSON.parse(localStorage.getItem("pesanan")) || [];

function render() {
  const tbody = document.getElementById("daftarPesanan");
if (!tbody) return;
tbody.innerHTML = "";
  let total = 0;

  pesanan.forEach((item, index) => {
    total += item.subtotal;
    tbody.innerHTML += `
      <tr>
        <td>${item.menu}</td>
        <td>Rp${item.harga.toLocaleString()}</td>
        <td>${item.jumlah}</td>
        <td>Rp${item.subtotal.toLocaleString()}</td>
        <td>
          <span class="hapus" onclick="hapusPesanan(${index})">Hapus</span>
        </td>
      </tr>
    `;
  });

  document.getElementById("totalBayar").innerText =
    "Total: Rp" + total.toLocaleString();
}

function tambahPesanan() {
  const menuEl = document.getElementById("menu");
  const menu = menuEl.options[menuEl.selectedIndex].text;
  const harga = parseInt(menuEl.value);
  const jumlah = parseInt(document.getElementById("jumlah").value);
  const subtotal = harga * jumlah;

  pesanan.push({ menu, harga, jumlah, subtotal });
  localStorage.setItem("pesanan", JSON.stringify(pesanan));
  render();
}

function hapusPesanan(index) {
  pesanan.splice(index, 1);
  localStorage.setItem("pesanan", JSON.stringify(pesanan));
  render();
}

if (document.getElementById("daftarPesanan")) {
  render();
}


function checkout() {
  if (pesanan.length === 0) {
    alert("Belum ada pesanan!");
    return;
  }

  let total = pesanan.reduce((sum, item) => sum + item.subtotal, 0);

  // 🔹 Nomor admin (WA)
  let noAdmin = "6283890881440"; // GANTI dengan nomor kamu

  // 🔹 Pesan otomatis
  let pesan = "Halo Admin, saya ingin memesan:\n\n";

  pesanan.forEach((item) => {
    pesan += `${item.menu} x${item.jumlah} = Rp${item.subtotal}\n`;
  });

  pesan += `\nTotal: Rp${total}`;

  // 🔹 Link WhatsApp
  let url = `https://wa.me/${6283890881440}?text=${encodeURIComponent(pesan)}`;

  // 🔹 Hapus pesanan setelah checkout
  localStorage.removeItem("pesanan");
  pesanan = [];

  render();
  
  alert("Checkout berhasil! Anda akan diarahkan ke WhatsApp admin.");

  // 🔹 Buka WhatsApp
  window.open(url, "_blank");
}
function resetPesanan() {
  if (confirm("Yakin ingin menghapus semua pesanan?")) {
    pesanan = [];
    localStorage.removeItem("pesanan");
    render();
  }
}

// ================= ADMIN =================

function renderAdmin() {
  const tbody = document.getElementById("dataAdmin");
  if (!tbody) return; // Supaya tidak error di index.html

  tbody.innerHTML = "";
  let total = 0;

  let data = JSON.parse(localStorage.getItem("pesanan")) || [];

  data.forEach((item) => {
    total += item.subtotal;
    tbody.innerHTML += `
      <tr>
        <td>${item.menu}</td>
        <td>Rp${item.harga.toLocaleString()}</td>
        <td>${item.jumlah}</td>
        <td>Rp${item.subtotal.toLocaleString()}</td>
      </tr>
    `;
  });

  document.getElementById("totalAdmin").innerText =
    "Total: Rp" + total.toLocaleString();
}

function hapusSemua() {
  if (confirm("Yakin ingin menghapus semua pesanan?")) {
    localStorage.removeItem("pesanan");
    alert("Semua pesanan berhasil dihapus!");
    renderAdmin();
  }
}

function kembali() {
  window.location.href = "index.html";
}

renderAdmin();

// ================= LOGIN ADMIN =================

const ADMIN_PASSWORD = "12345"; // ganti password di sini

function loginAdmin() {
  const passwordInput = document.getElementById("password");
  if (!passwordInput) return;

  const inputPassword = passwordInput.value;

  if (inputPassword === ADMIN_PASSWORD) {
    localStorage.setItem("isAdmin", "true");
    alert("Login berhasil!");
    window.location.href = "admin.html";
  } else {
    alert("Password salah!");
  }
}


function logoutAdmin() {
  localStorage.removeItem("isAdmin");
  window.location.href = "index.html";
}
