// RESET DATA ABSENSI SETIAP HARI

const hariIni = new Date().toLocaleDateString();
const hariTerakhir = localStorage.getItem("lastReset");

if (hariTerakhir !== hariIni) {
    localStorage.removeItem("absensi");   // hapus data absensi
    localStorage.setItem("lastReset", hariIni); // simpan tanggal reset
}
const beep = new Audio("beep.mp3");

// daftar siswa
const siswa = {
    "2025302001": "ulya maffinda",
    "2025302002": "m raihan",
    "2025302003": "m rifa'i",
    "2025302004": "mhd.fahreza aulia",
    "2025302005": "salianda",
    "2025302006": "ian al azis",
    "2025302007": "raiyan nunjinan",
    "2025302008": "muhammad oki wijaya",
    "2025302009": "muhammad raisul fata",
    "2025302010": "zulfahmi",
    "2025302011": "riski munandar",
    "2025302012": "satrio desky",
    "2025302013": "muhammad ryan",
    "2025302014": "raja aditya",
    "2025302015": "abdul arifin",
    "2025302016": "fajri nur ichsan",
    "2025302017": "fazlul",
    "2025302018": "habib al mulki",
    "2025302019": "abdul salam",
    "2025302020": "muhammad meutuah bohate",
    "2025302021": "radja maulana al rifqi",
    "2025302022": "rasya andhika pratama",
    "2025302023": "m.nabil tri syahputra",
    "2025302024": "zhafira putroe rendra",
};

// batas jam masuk
const batasMasuk = "08:00";

function onScanSuccess(text) {
    let data = JSON.parse(localStorage.getItem("absensi")) || [];

    let now = new Date();
    let tanggal = now.toLocaleDateString();
    let jam = now.toLocaleTimeString();
    let jamSekarang = now.toTimeString().slice(0,5);

    let nama = siswa[text] || "Tidak dikenal";

    let absenHariIni = data.find(
        d => d.id === text && d.tanggal === tanggal
    );

    beep.play();

    if (!absenHariIni) {
        let status = jamSekarang > batasMasuk ? "Terlambat" : "Tepat Waktu";

        data.push({
            id: text,
            nama: nama,
            tanggal: tanggal,
            jam_masuk: jam,
            jam_pulang: "-",
            status: status
        });

        alert(`Absen MASUK berhasil (${status})`);
    }
    else if (absenHariIni.jam_pulang === "-") {
        absenHariIni.jam_pulang = jam;
        alert("Absen PULANG berhasil");
    }
    else {
        alert("Anda sudah absen masuk & pulang hari ini");
        return;
    }

    localStorage.setItem("absensi", JSON.stringify(data));
}

new Html5Qrcode("reader").start(
    { facingMode: "environment" },
    { fps: 10, qrbox: 250 },
    onScanSuccess
);
