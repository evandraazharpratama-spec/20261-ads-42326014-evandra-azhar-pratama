let saldo = 100000000;
let saldoTampil = true;

let transaksi = [];

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

function updateSaldo() {
    document.getElementById("saldo").innerText =
        saldoTampil ? formatRupiah(saldo) : "Rp ••••••";
}

function toggleSaldo() {
    saldoTampil = !saldoTampil;
    updateSaldo();
}

function topUp() {
    let jumlah = Number(prompt("Masukkan jumlah top up:"));

    if (!Number.isFinite(jumlah) || !Number.isInteger(jumlah) || jumlah <= 0) {
        alert("Jumlah tidak valid!");
        return;
    }

    saldo += jumlah;

    transaksi.unshift("Top Up simulasi: " + formatRupiah(jumlah));

    updateSaldo();
    updateTransaksi();

    alert("Top Up simulasi berhasil!");
}

function kirim() {
    let nama = prompt("Masukkan nama penerima:");

    if (!nama || !nama.trim()) {
        alert("Nama penerima harus diisi!");
        return;
    }

    let jumlah = Number(prompt("Masukkan jumlah kirim:"));

    if (!Number.isFinite(jumlah) || !Number.isInteger(jumlah) || jumlah <= 0) {
        alert("Jumlah tidak valid!");
        return;
    }

    if (jumlah > saldo) {
        alert("Saldo tidak mencukupi!");
        return;
    }

    saldo -= jumlah;

    transaksi.unshift(
        "Kirim simulasi ke " + nama + ": " + formatRupiah(jumlah)
    );

    updateSaldo();
    updateTransaksi();

    alert("Simulasi pengiriman berhasil!");
}

function tampilkanQR() {
    alert("Fitur QRIS masih berupa simulasi.");
}

function riwayat() {
    document.querySelector(".transaksi").scrollIntoView({
        behavior: "smooth"
    });
}

function updateTransaksi() {
    let daftar = document.getElementById("daftarTransaksi");

    daftar.innerHTML = "";

    if (transaksi.length === 0) {
        daftar.innerHTML = "<p>Belum ada transaksi.</p>";
        return;
    }

    transaksi.forEach(function(item) {
        let p = document.createElement("p");
        p.textContent = item;
        daftar.appendChild(p);
    });
}

updateSaldo();