function tambah(a,b) {
    return a + b;
}

function kurang(a,b) {
    return a-b;
}

function kali(a,b) {
    return a*b;
}

function bagi(a,b) {
    if (a == 0 || b == 0) {
        return "Tidak bisa membagi dengan nol.";
    } else {
        return a / b;
    }
}

const hitungRataRata = function (angka) {
    let total = 0;
    let n = 0;
    let rataRata;
    for (let i = 0; i < angka.length; i++) {
        total += angka[i];
        n++;
    }
    
    rataRata = total / n;
    return rataRata;
}

const cariTerbesar = function (angka) {
    let max = 0;

    for (let i = 0; i < angka.length; i++) {
        if (angka[i] > max) {
            max = angka[i];
        }
    }
    return max;
}

const kuadrat = x => x**2;
const isGenap = x => {
    return x % 2 == 0;
}
const formatRp = (x) => {
    if (!Number.isInteger(x)) return `FormatRp: argumen harus angka.`;
    return `Rp. ${x}`;
}


console.log(`pertambahan: ${tambah(5,5)}`);
console.log(`perkurangan: ${kurang(5,5)}`);
console.log(`perkalian: ${kali(5,5)}`);
console.log(`pembagian: ${bagi(5,5)}`);
console.log(`Rata rata dari array: ${hitungRataRata([50,40,80,95,30,45])}`);
console.log(`Angka yang terbesar: ${cariTerbesar([40,30,50,99,223,431,364])}`);
console.log(`Kuadrat dari: ${kuadrat(5)}`);
console.log(`Apakah genap: ${isGenap(6)}`);
console.log(formatRp(4000));
