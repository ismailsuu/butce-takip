const aciklamaInput = document.getElementById("aciklamaInput");
const tutarInput = document.getElementById("tutarInput");
const turSecimi = document.getElementById("turSecimi");
const kategoriSecimi = document.getElementById("kategoriSecimi");
const islemEkleBtn = document.getElementById("islemEkleBtn");
const filtreSecimi = document.getElementById("filtreSecimi");
const tumunuSilBtn = document.getElementById("tumunuSilBtn");
const islemListesi = document.getElementById("islemListesi");

const netBakiyeEl = document.getElementById("netBakiye");
const toplamGelirEl = document.getElementById("toplamGelir");
const toplamGiderEl = document.getElementById("toplamGider");

const dilBtn = document.getElementById("dilBtn");
const temaBtn = document.getElementById("temaBtn");

const ceviriler = {
    tr: {
        baslik: "Bütçe Takip Paneli",
        altBaslik: "Gelir ve giderlerini kategorilere göre anlık yönet",
        bakiye: "Net Bakiye",
        gelir: "Toplam Gelir",
        gider: "Toplam Gider",
        formBaslik: "Yeni İşlem Ekle",
        aciklama: "Açıklama",
        aciklamaPlaceholder: "Örn: Market alışverişi, Maaş...",
        tutar: "Tutar (₺)",
        tur: "İşlem Türü",
        secenekGider: "Gider (-)",
        secenekGelir: "Gelir (+)",
        kategori: "Kategori",
        kaydet: "İşlemi Kaydet",
        listeBaslik: "Son İşlemler",
        filtreHepsi: "Tüm İşlemler",
        filtreGelir: "Sadece Gelirler",
        filtreGider: "Sadece Giderler",
        tumunuSil: "Tümünü Sil",
        silmeOnay: "Tüm işlemler kalıcı olarak silinsin mi?",
        bosListe: "Henüz kayıtlı işlem yok.",
        sil: "Sil",
        koyuBtn: "🌙 Koyu",
        acikBtn: "☀️ Açık",
        kategoriler: {
            market: "Market & Gıda",
            fatura: "Faturalar",
            ulasim: "Ulaşım",
            eglence: "Eğlence",
            maas: "Maaş & Ek Gelir",
            diger: "Diğer"
        }
    },
    en: {
        baslik: "Budget & Expense Tracker",
        altBaslik: "Manage your income and expenses by category in real time",
        bakiye: "Net Balance",
        gelir: "Total Income",
        gider: "Total Expense",
        formBaslik: "Add New Transaction",
        aciklama: "Description",
        aciklamaPlaceholder: "e.g. Groceries, Monthly Salary...",
        tutar: "Amount ($)",
        tur: "Type",
        secenekGider: "Expense (-)",
        secenekGelir: "Income (+)",
        kategori: "Category",
        kaydet: "Save Transaction",
        listeBaslik: "Recent Transactions",
        filtreHepsi: "All Transactions",
        filtreGelir: "Income Only",
        filtreGider: "Expenses Only",
        tumunuSil: "Clear All",
        silmeOnay: "Delete all transactions permanently?",
        bosListe: "No transactions recorded yet.",
        sil: "Delete",
        koyuBtn: "🌙 Dark",
        acikBtn: "☀️ Light",
        kategoriler: {
            market: "Groceries & Food",
            fatura: "Bills & Utilities",
            ulasim: "Transportation",
            eglence: "Entertainment",
            maas: "Salary & Extra Income",
            diger: "Other"
        }
    }
};

const sistemKoyuMu =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
const kayitliTema = localStorage.getItem("butce_tema");

let aktifDil = localStorage.getItem("butce_dil") || "tr";
let aktifTema = kayitliTema || (sistemKoyuMu ? "koyu" : "acik");
let islemler = JSON.parse(localStorage.getItem("butce_islemler")) || [];

function verileriKaydet() {
    localStorage.setItem("butce_islemler", JSON.stringify(islemler));
}

function temaUygula() {
    const sozluk = ceviriler[aktifDil];
    if (aktifTema === "koyu") {
        document.documentElement.setAttribute("data-tema", "koyu");
        temaBtn.textContent = sozluk.acikBtn;
    } else {
        document.documentElement.removeAttribute("data-tema");
        temaBtn.textContent = sozluk.koyuBtn;
    }
    localStorage.setItem("butce_tema", aktifTema);
}

if (window.matchMedia) {
    const medyaSorgusu = window.matchMedia("(prefers-color-scheme: dark)");
    medyaSorgusu.addEventListener("change", (event) => {
        if (!localStorage.getItem("butce_tema")) {
            aktifTema = event.matches ? "koyu" : "acik";
            temaUygula();
        }
    });
}

function dilUygula() {
    const sozluk = ceviriler[aktifDil];
    document.documentElement.lang = aktifDil;

    document.getElementById("baslikMetin").textContent = sozluk.baslik;
    document.getElementById("altBaslikMetin").textContent = sozluk.altBaslik;
    document.getElementById("etiketBakiye").textContent = sozluk.bakiye;
    document.getElementById("etiketGelir").textContent = sozluk.gelir;
    document.getElementById("etiketGider").textContent = sozluk.gider;
    document.getElementById("formBaslik").textContent = sozluk.formBaslik;
    document.getElementById("etiketAciklama").textContent = sozluk.aciklama;
    aciklamaInput.placeholder = sozluk.aciklamaPlaceholder;
    document.getElementById("etiketTutar").textContent = sozluk.tutar;
    document.getElementById("etiketTur").textContent = sozluk.tur;
    document.getElementById("secenekGider").textContent = sozluk.secenekGider;
    document.getElementById("secenekGelir").textContent = sozluk.secenekGelir;
    document.getElementById("etiketKategori").textContent = sozluk.kategori;
    islemEkleBtn.textContent = sozluk.kaydet;
    document.getElementById("listeBaslik").textContent = sozluk.listeBaslik;
    document.getElementById("filtreHepsi").textContent = sozluk.filtreHepsi;
    document.getElementById("filtreGelir").textContent = sozluk.filtreGelir;
    document.getElementById("filtreGider").textContent = sozluk.filtreGider;
    tumunuSilBtn.textContent = sozluk.tumunuSil;

    for (let i = 0; i < kategoriSecimi.options.length; i += 1) {
        const opt = kategoriSecimi.options[i];
        opt.textContent = sozluk.kategoriler[opt.value];
    }

    dilBtn.textContent = aktifDil === "tr" ? "EN" : "TR";
    localStorage.setItem("butce_dil", aktifDil);

    temaUygula();
    listeyiCiz();
}

function paraFormatla(sayi) {
    const simge = aktifDil === "tr" ? "₺" : "$";
    const yerel = aktifDil === "tr" ? "tr-TR" : "en-US";
    return simge + sayi.toLocaleString(yerel, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function ozetiGuncelle() {
    let gelir = 0;
    let gider = 0;

    for (let i = 0; i < islemler.length; i += 1) {
        if (islemler[i].tur === "gelir") {
            gelir += islemler[i].tutar;
        } else if (islemler[i].tur === "gider") {
            gider += islemler[i].tutar;
        }
    }

    toplamGelirEl.textContent = paraFormatla(gelir);
    toplamGiderEl.textContent = paraFormatla(gider);
    netBakiyeEl.textContent = paraFormatla(gelir - gider);
}

function listeyiCiz() {
    islemListesi.innerHTML = "";
    const seciliFiltre = filtreSecimi.value;
    const sozluk = ceviriler[aktifDil];
    let gorunenSayisi = 0;

    for (let i = 0; i < islemler.length; i += 1) {
        const islem = islemler[i];

        if (seciliFiltre !== "hepsi" && islem.tur !== seciliFiltre) {
            continue;
        }

        gorunenSayisi += 1;

        const satir = document.createElement("li");
        satir.classList.add("islem-satiri", islem.tur);

        const solKutu = document.createElement("div");
        const kategoriAdi = sozluk.kategoriler[islem.kategori] || islem.kategori;
        solKutu.innerHTML = `<strong>${islem.aciklama}</strong><br><small>${kategoriAdi}</small>`;

        const sagKutu = document.createElement("div");
        sagKutu.classList.add("sag-grup");

        const tutarSpan = document.createElement("strong");
        const isaret = islem.tur === "gelir" ? "+" : "-";
        tutarSpan.textContent = `${isaret} ${paraFormatla(islem.tutar)}`;

        const silBtn = document.createElement("button");
        silBtn.type = "button";
        silBtn.classList.add("sil-btn");
        silBtn.textContent = sozluk.sil;
        silBtn.addEventListener("click", () => {
            islemler.splice(i, 1);
            verileriKaydet();
            listeyiCiz();
        });

        sagKutu.appendChild(tutarSpan);
        sagKutu.appendChild(silBtn);

        satir.appendChild(solKutu);
        satir.appendChild(sagKutu);
        islemListesi.appendChild(satir);
    }

    if (gorunenSayisi === 0) {
        const bos = document.createElement("li");
        bos.classList.add("bos-mesaj");
        bos.textContent = sozluk.bosListe;
        islemListesi.appendChild(bos);
    }

    ozetiGuncelle();
}

function islemEkle() {
    const aciklama = aciklamaInput.value.trim();
    const tutar = parseFloat(tutarInput.value);
    const tur = turSecimi.value;
    const kategori = kategoriSecimi.value;

    if (aciklama === "" || isNaN(tutar) || tutar <= 0) {
        return;
    }

    islemler.push({
        id: Date.now(),
        aciklama: aciklama,
        tutar: tutar,
        tur: tur,
        kategori: kategori
    });

    verileriKaydet();
    aciklamaInput.value = "";
    tutarInput.value = "";
    listeyiCiz();
}

islemEkleBtn.addEventListener("click", islemEkle);

tutarInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        islemEkle();
    }
});

filtreSecimi.addEventListener("change", listeyiCiz);

tumunuSilBtn.addEventListener("click", () => {
    if (islemler.length === 0) return;

    const sozluk = ceviriler[aktifDil];
    const onay = window.confirm(sozluk.silmeOnay);
    if (!onay) return;

    islemler = [];
    verileriKaydet();
    listeyiCiz();
});

temaBtn.addEventListener("click", () => {
    aktifTema = aktifTema === "acik" ? "koyu" : "acik";
    temaUygula();
});

dilBtn.addEventListener("click", () => {
    aktifDil = aktifDil === "tr" ? "en" : "tr";
    dilUygula();
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch((err) => {
            console.error("Service Worker kaydı başarısız:", err);
        });
    });
}

dilUygula();
