function kirimDataServer(npm, kelas, isSuccess) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isSuccess) {
                resolve(
                    `[Kelas ${kelas} - ${npm}] Data berhasil dikirim ke server!`
                );
            } else {
                reject(new Error("Koneksi jaringan terputus!"));
            }
        }, 500);
    });
}
async function prosesSinkronisasi(npm, kelas, isSuccess) {
    try {
        const hasil = await kirimDataServer(npm, kelas, isSuccess);
        console.log(hasil);
    } catch (error) {
        console.log(
            `[Kelas ${kelas} - ${npm}] Log Developer: ${error.message}`
        );
        // Lempar kembali error asli
        throw error;
    } finally {
        console.log(
            `[Kelas ${kelas} - ${npm}] [FINALLY] Menutup koneksi soket dan merilis memori...`
        );
    }
}
async function jalankanAplikasi() {
    const npm = "251713373";
    const kelas = "A";

    // Skenario gagal
    try {
        await prosesSinkronisasi(npm, kelas, false);
    } catch (error) {
        console.log(
            `[Kelas ${kelas} - ${npm}] Global Handler menangkap re-throw: ${error.message}`
        );
    }
    // Skenario berhasil
    await prosesSinkronisasi(npm, kelas, true);
}

// Menjalankan aplikasi
jalankanAplikasi();