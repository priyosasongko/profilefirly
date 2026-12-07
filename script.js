function hubungiWhatsApp() {
    // Nomor WhatsApp tujuan
    let nomor = "6281398038283";

    // Pesan otomatis
    let pesan = "Halo, kak firly ganteng. aku tertarik untuk mengenal kakak lebih jauh";

    // Membuat link WhatsApp
    let url = "https://wa.me/" + nomor + "?text=" + encodeURIComponent(pesan);
    // Mengarahkan ke WhatsApp
    window.open(url, "_blank");
}

// Membuka popup foto proyek
function bukaPopup(gambar) {
    let popup = document.getElementById("popup-foto");
    let popupGambar = document.getElementById("popup-gambar");

    popupGambar.src = gambar.src;
    popup.style.display = "flex";
}

// Menutup popup foto proyek
function tutupPopup() {
    document.getElementById("popup-foto").style.display = "none";
}

// Menutup popup menggunakan tombol ESC
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        tutupPopup();
    }
});