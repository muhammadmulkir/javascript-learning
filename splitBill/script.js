const formatRp = (angka) => {
    return `Rp. ${angka.toLocaleString("id-ID")}`;
};

const bagiRata = function (angka, orang) {
    return Math.ceil(angka / orang);
};

function prosesBagi() {
    const total = document.getElementById("inputTotal").value;
    const orang = document.getElementById("inputTotalOrang").value;

    document.getElementById("outHarga").textContent = formatRp(Math.ceil(total));
    document.getElementById("outHargaOrang").textContent = formatRp(bagiRata(total, orang));
}

document.getElementById("btnTotal").addEventListener("click", prosesBagi);