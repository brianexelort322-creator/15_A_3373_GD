class SaldoTidakCukupError extends Error {
    constructor(message) {
        super(message);
        this.name = "SaldoTidakCukupError";
    }
}
function prosesPenarikan(npm, kelas, saldo, nominalTarik) {
    try {
        // Validasi tipe data dan nominal penarikan
        if (typeof saldo !== "number" ||
            typeof nominalTarik !== "number" ||
            nominalTarik <= 0) {
            throw new Error("Nominal penarikan harus berupa angka positif!");
        }
        // Validasi kecukupan saldo
        if (nominalTarik > saldo) {
            throw new SaldoTidakCukupError(
                "Saldo tidak mencukupi untuk penarikan!"
            );
        }
        // Proses penarikan
        const sisaSaldo = saldo - nominalTarik;

        console.log(
            `[Kelas ${kelas} - NPM ${npm}] Penarikan Rp ${nominalTarik} berhasil! Sisa saldo: Rp ${sisaSaldo}`
        );
    } catch (error) {
        if (error instanceof SaldoTidakCukupError) {
            console.log(
                `[Kelas ${kelas} - NPM ${npm}] [CUSTOM ERROR] ${error.name}: ${error.message}`
            );
        } else {
            console.log(
                `[Kelas ${kelas} - NPM ${npm}] [VALIDASI GAGAL] ${error.message}`
            );
        }
    }
}

// Uji coba
prosesPenarikan("251713373", "A", 500000, 0);
prosesPenarikan("251713373", "A", 500000, 750000);
prosesPenarikan("251713373", "A", 500000, 200000);