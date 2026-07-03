const spanElement = document.getElementById('badge');
spanElement.innerText = 'Developed by A-Plas IT - v6.2.1';

let kullanici = {
    sicilNo: '',
    adSoyad: '',
    lokasyon: 'A3',
    plant: '03', // bilgehan canias
    makineKodu: '',
    shift: '',
    durusBaslangic: '',
    durusBitis: '',
    durusSuresi: '',
    durusKodlari: [],
    durusAciklama: []
};

let parca = {
    barkod: '',
    stokNo: '',
    isemriNo: '',
    onayNo: '', // bilgehan canias
    renk: '',
    skidNo: '',
    boyanmaZamani: '',
    recete: '',
    islem: '',
    islemSonuc: '',
    hataKodlari: [],
    hataAciklama: [],
    secilenBolgeler: [],
    isemriNoPolish: '',
    stokNoPolish: '',
    mlzAdiPolish: '',
    isemriBaslangic: '', // bilgehan canias
    isemriBitis: '', // bilgehan canias
    kaliteKontrolVarMi: '0', // bilgehan canias
    openDate: '', // bilgehan canias
    qtyinbox: 1, // bilgehan canias
    isemriHedef: 0, // bilgehan canias
    isemriKalan: 0, // bilgehan canias
    yarimKasa: 0, // bilgehan canias yarım kasa
    foto: '1',
    islemBaslangic: '',
    islemBitis: '',
    islemSuresi: '',
    mukerrer: ''
};

let sayac = {
    uretimVardiya: 0,
    polishOkVardiya: 0,
    polishIskartaVardiya: 0,
    polishReworkVardiya: 0,
    iskartaVardiya: 0
}

let uretim = {
    start: '',
    end: '',
    durusStart: '',
    durusEnd: '',
    kalanSure: 15 * 60,
}

let uretimInfo = {
    barkodExists: '',
    kaliteBaslangic: '',
    kaliteBitis: '',
    kaliteDurumId: '',
    kaliteDurumAciklama: '',
    kaliteSicilNo: '',
    kaliteSicilAdiSoyadi: '',

    id: '',
    tezgah: '',
    okutulanBarkod: '',
    stokNo: '',
    isemriNo: '',
    polishSicilNo: '',
    polishSicilAdiSoyadi: '',
    skidNo: '',
    polishIslem: '',
    islemBolge: [],
    polishHataKodu: [],
    polishHataAciklama: [],
    kayitTarihi: '',
    polishSonuc: '',
    polishVardiya: '',
    polishBaslangic: '',
    polishBitis: '',
    polishIslemSuresi: '',
    recete: '',
}
// Create a Proxy to monitor changes to the kullanici object
kullanici = new Proxy(kullanici, {
    set(target, property, value) {
        if (property === 'shift' && target[property] !== value) {
            shiftChanged();
        }
        target[property] = value;
        return true;
    }
});

// bilgehan kutu başlangıç
async function showYarimKasa() {
    const chk = document.getElementById('yarimKasa');
    const lbl = document.getElementById('yarimKasaLabel');

    chk.style.display = 'inline';
    chk.disabled = false;
    lbl.style.display = 'inline';
    lbl.style.color = 'black';
}

async function hideYarimKasa() {
    const chk = document.getElementById('yarimKasa');
    const lbl = document.getElementById('yarimKasaLabel');

    chk.style.display = 'none';
    chk.disabled = true;
    lbl.style.display = 'none';
}
// bilgehan kutu bitiş

function shiftChanged() {
    sayac.iskartaVardiya = 0;
    sayac.uretimVardiya = 0;
    sayac.polishOkVardiya = 0;
    sayac.polishReworkVardiya = 0;
    sayac.polishIskartaVardiya = 0;

    document.getElementById("okCounter").innerHTML = sayac.uretimVardiya.toString();
    document.getElementById("polishOkCounter").innerHTML = sayac.polishOkVardiya.toString();
    document.getElementById("polishReworkCounter").innerHTML = sayac.polishReworkVardiya.toString();
    document.getElementById("polishIskartaCounter").innerHTML = sayac.polishIskartaVardiya.toString();
    document.getElementById("iskartaCounter").innerHTML = sayac.iskartaVardiya.toString();
    cikis();
}

async function cikis() {
    document.getElementById("sicilText").innerHTML = '';
    kullanici.sicilNo = '';
    kullanici.adSoyad = '';

    //document.getElementById('popup').style.display = 'none';
    document.getElementById("sicilText").innerHTML = 'SİCİL GİRİŞİ YAPILMADI'
    document.getElementById('content').style.display = 'none';
    document.getElementById('content2').style.display = 'none';
    document.getElementById("sicilInput").value = '';
    document.getElementById("baslik").innerHTML = 'POLİŞ'

    document.getElementById("barkod").value = '';
    await temizle();
    deselectAll();
    document.getElementById('imageGrid2').style.backgroundImage = `url('../pictures/logo_aplas.png')`;
}

async function temizle() {
    parca.barkod = '';
    parca.stokNo = '';
    parca.isemriNo = '';
    parca.onayNo = ''; // bilgehan canias
    parca.renk = '';
    parca.boyanmaZamani = '';
    parca.recete = '';
    parca.islem = '';
    parca.islemSonuc = '';
    parca.hataKodlari = [];
    parca.hataAciklama = [];
    parca.secilenBolgeler = [];
    parca.stokNoPolish = '';
    parca.isemriNoPolish = '';
    parca.mlzAdiPolish = '';
    parca.isemriBaslangic = ''; // bilgehan canias
    parca.isemriBitis = ''; // bilgehan canias
    parca.openDate = ''; // bilgehan canias
    parca.kaliteKontrolVarMi = '0'; // bilgehan canias
    parca.qtyinbox = 1; // bilgehan canias
    parca.isemriHedef = 0; // bilgehan canias
    parca.isemriKalan = 0; // bilgehan canias
    parca.yarimKasa = 0; // bilgehan canias yarım kasa
    parca.skidNo = '';
    parca.islemBaslangic = '';
    parca.islemBitis = '';
    parca.islemSuresi = '';
    parca.mukerrer = '';

    kullanici.durusKodlari = [];
    kullanici.durusAciklama = [];
    kullanici.durusBaslangic = '';
    kullanici.durusBitis = '';
    kullanici.durusSuresi = '';

    uretim.start = '';
    uretim.end = '';
    uretim.durusStart = '';
    uretim.durusEnd = '';

    uretimInfo.barkodExists = '';
    uretimInfo.kaliteBaslangic = '';
    uretimInfo.kaliteBitis = '';
    uretimInfo.kaliteDurumId = '';
    uretimInfo.kaliteDurumAciklama = '';
    uretimInfo.kaliteSicilNo = '';
    uretimInfo.kaliteSicilAdiSoyadi = '';
    uretimInfo.id = '';
    uretimInfo.tezgah = '';
    uretimInfo.okutulanBarkod = '';
    uretimInfo.stokNo = '';
    uretimInfo.isemriNo = '';
    uretimInfo.polishSicilNo = '';
    uretimInfo.polishSicilAdiSoyadi = '';
    uretimInfo.skidNo = '';
    uretimInfo.polishIslem = '';
    uretimInfo.polishIslemBolge = [];
    uretimInfo.polishHataKodu = [];
    uretimInfo.polishHataAciklama = [];
    uretimInfo.kayitTarihi = '';
    uretimInfo.polishSonuc = '';
    uretimInfo.polishVardiya = '';
    uretimInfo.polishBaslangic = '';
    uretimInfo.polishBitis = '';
    uretimInfo.polishIslemSuresi = '';
    uretimInfo.recete = '';

    const chk = document.getElementById("yarimKasa"); // bilgehan canias yarım kasa
    chk.checked = false // bilgehan canias yarım kasa
    document.getElementById("stokNo").value = '';
    document.getElementById("renk").value = '';
    document.getElementById("boyanmaZamani").value = '';
    document.getElementById("skidNo").value = '';
    document.getElementById("polishIslemBolge").value = '';
    document.getElementById("polishSebebi").value = '';
    document.getElementById("isemri").innerHTML = 'Boyahane Barkodu Okutunuz...';

    var baseBackgroundImageUrl = `../pictures/logo_aplas.png`;
    document.querySelector('.image-grid').style.backgroundImage = `url('${baseBackgroundImageUrl}')`;

    document.getElementById("currentCount").textContent = 0; // bilgehan kutu
    document.getElementById("totalCount").textContent = 0; // bilgehan kutu
    document.getElementById('imageGrid1').style.display = 'grid';
    document.getElementById('imageGrid2').style.display = 'none';
    document.getElementById("changeButton").innerHTML = '2. FOTOĞRAFA GEÇ';
    parca.foto = '1'
    deselectAll();
    hideYarimKasa();
}

function durusTime() {
    document.getElementById("duration").innerHTML = 'DURUŞ BAŞLANGICI : ' + kullanici.durusBaslangic;
    document.getElementById("durusSebebi").innerHTML = 'DURUŞ SEBEBİ : ' + kullanici.durusAciklama[0];

}

function belirsizDurus() {
    kullanici.durusKodlari[0] = 'ED096';
    kullanici.durusAciklama[0] = 'IOT BELİRSİZ DURUŞ';

    {
        uretim.durusStart = new Date();
        kullanici.durusBaslangic = formatToSqlDateTime(uretim.durusStart);
        console.log('İşlem ' + kullanici.durusBaslangic + ' de başladı...');

        // Close the popup after collecting the data
        document.getElementById('popupDurus').style.display = 'none';
        document.getElementById('screen').style.display = 'none';
        document.getElementById('durusScreen').style.display = 'flex';
        deselectAll();
        durusTime();
    }
}

function startIntervals() {
    setInterval(() => {
        if (uretim.kalanSure > 0) {
            uretim.kalanSure = uretim.kalanSure - 1;
            //console.log('Belirsiz duruşa kalan süre ' + uretim.kalanSure + ' saniye');
            if (uretim.kalanSure === 0) {
                belirsizDurus();
            }
        }
    }, 1000);
};

function updateTime() {
    var now = new Date(); // Şu anki zamanı al
    var clockElement = document.getElementById("clock"); // Saat alanını seç
    var formattedTime = now.getHours() + ":" +
        ('0' + now.getMinutes()).slice(-2) + ":" +
        ('0' + now.getSeconds()).slice(-2); // Saati biçimlendir

    var formattedDate = now.getDate() + "/" +
        (now.getMonth() + 1) + "/" +
        now.getFullYear(); // Tarihi biçimlendir

    kullanici.shift = getShift(now.getHours()); // Vardiya bilgisini al

    // Tarih, saat ve vardiya bilgilerini güncelle
    clockElement.innerHTML = formattedDate + " " + formattedTime + " - Vardiya " + kullanici.shift;



    // Her saniyede bir fonksiyonu çağır
    setTimeout(updateTime, 1000);
}

function getShift(hour) {
    if (hour >= 8 && hour <= 15) {
        return 2; // 08.00-15.59 arası Vardiya 1
    } else if (hour >= 16 && hour <= 23) {
        return 3; // 16.00-23.59 arası Vardiya 2
    } else {
        return 1; // 00.00-07.59 arası Vardiya 3
    }
}

function checkBolge() {
    if (parca.secilenBolgeler.length === 0) {
        return false
    }
    else { return true }
}

function getCurrentDateTime() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
    const day = String(now.getDate()).padStart(2, '0');

    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

async function fetchBarkodInfo(barkod) {
    // Create form data to send in the POST request
    const formData = new FormData();
    formData.append('barkod', barkod);

    // Return the fetch call to ensure the Promise is returned
    return fetch('../functions/barkod_bilgisi.php', {
        method: 'POST',
        body: formData
    })
        .then(response => response.json()) // Parse the JSON from the response
        .then(data => {

            uretimInfo.id = data.ID;
            uretimInfo.tezgah = data.TEZGAH;
            uretimInfo.okutulanBarkod = data.OKUTULAN_BARKOD;
            uretimInfo.stokNo = data.STOK_NO;
            uretimInfo.isemriNo = data.ISEMRI_NO;
            uretimInfo.polishSicilNo = data.SICIL_NO;
            uretimInfo.polishSicilAdiSoyadi = data.SICIL_ADI_SOYADI;
            uretimInfo.skidNo = data.SKID_NO;
            uretimInfo.polishIslem = data.ISLEM;
            uretimInfo.kayitTarihi = data.KAYIT_TARIHI;
            uretimInfo.polishSonuc = data.SONUC;
            uretimInfo.polishVardiya = data.VARDIYA;
            uretimInfo.polishIslemSuresi = data.ISLEM_SURESI;
            uretimInfo.recete = data.RECETE;
            uretimInfo.kaliteDurumId = data.KALITE_DURUM_ID;
            uretimInfo.kaliteDurumAciklama = data.KALITE_DURUM;

            uretimInfo.polishBaslangic = formatToDateTime(data.ISLEM_BASLANGIC.date);
            uretimInfo.polishBitis = formatToDateTime(data.ISLEM_BITIS.date);

            uretimInfo.polishIslemBolge = toArray(data.ISLEM_BOLGE);
            uretimInfo.polishHataKodu = toArray(data.HATA_KODU);
            uretimInfo.polishHataAciklama = toArray(data.HATA_ACIKLAMA);

            console.log(uretimInfo);
        })
        .catch(error => {
            // Log any errors
            console.error('Error:', error);
        });
}

function formatToDateTime(sqlDateTime) {
    // Parse the SQL DateTime string, removing the microseconds part if present
    let [datePart, timePart] = sqlDateTime.split(' ');

    // Split the date part (YYYY-MM-DD) and rearrange to DD.MM.YYYY
    let [year, month, day] = datePart.split('-');
    let formattedDate = `${day}.${month}.${year}`;

    // Split the time part to remove the milliseconds (if needed)
    let formattedTime = timePart.split('.')[0]; // Strip microseconds

    return `${formattedDate} ${formattedTime}`;
}

function toArray(text) {
    text = text.replace(/"/g, '');
    let resultArray = text.split(',');

    return resultArray;
}

function selectProcessArea(bolgeler) {
    console.log("Önceki proseste seçilen bölgeler getiriliyor...");
    document.querySelectorAll('.image-grid div').forEach(item => {
        const areaName = item.textContent;

        if (bolgeler.length > 0 && bolgeler.includes(areaName)) {
            item.classList.toggle('selected');
            parca.secilenBolgeler.push(areaName);
        }
    });
}

async function processInfo() {
    try {
        await fetchBarkodInfo(parca.barkod);  // Wait for fetchBarkodInfo to finish
        console.log('DURUM ID >>>>> ' + uretimInfo.kaliteDurumId);
        console.log('DURUM ACIKLAMA >>>>> ' + uretimInfo.kaliteDurumAciklama);
        if (parca.barkod.length > 1 && parca.stokNo) {
            if (uretimInfo.kaliteDurumId == 2) {
                selectProcessArea(uretimInfo.polishIslemBolge);  // Executed after fetchBarkodInfo
                alert('Kalite tarafından ' + uretimInfo.polishIslemBolge + ' bölgelerinde ' + uretimInfo.polishHataKodu + ' kodlu hata tespit edildi. ' + uretimInfo.kaliteDurumAciklama + '. \n\nÖNCEKİ POLİŞ İŞLEMİ AYRINTILARI;\nOperatör adı : ' + uretimInfo.polishSicilAdiSoyadi + '\nİşlem tarihi : ' + uretimInfo.polishBitis);

                getIsemri(kullanici.plant, kullanici.makineKodu, parca.stokNo, async function (name) { // bilgehan canias
                    if (name !== null) {
                        if (parca.qtyinbox == 0) {
                            alert(parca.mlzAdiPolish + " MALZEMESİ İÇİN, KUTU İÇİ MİKTAR TANIMI EKSİK! CANIAS UYGULAMASINDAN TANIM YAPILMALI.")
                            await temizle();
                        }
                        else {
                            // bilgehan kutu başlangıç
                            await hideYarimKasa();
                            if (parca.kaliteKontrolVarMi == 0) {
                                await showYarimKasa();
                            }
                            document.getElementById("yarimKasa").checked = false
                            parca.yarimKasa = 0;
                            console.log("Yarım kasa mı ? >>>>>>", parca.yarimKasa);
                            let anlıkKutu = await currentCaseInfo(parca.onayNo);
                            document.getElementById("currentCount").textContent = anlıkKutu;
                            document.getElementById("totalCount").textContent = parca.qtyinbox;
                            if (anlıkKutu >= parca.qtyinbox) {
                                document.getElementById("yarimKasa").disabled = true;
                            } else {
                                document.getElementById("yarimKasa").disabled = false;
                            }
                            // bilgehan kutu bitiş
                            uretim.start = new Date();
                            uretimInfo.kaliteBaslangic = formatToSqlDateTime(uretim.start);
                            parca.islemBaslangic = formatToSqlDateTime(uretim.start);
                            // console.log('İşlem ' + uretimInfo.kaliteBaslangic + ' de başladı...');
                            document.getElementById("stokNo").value = parca.stokNo;
                            document.getElementById("renk").value = parca.renk;
                            document.getElementById("boyanmaZamani").value = parca.boyanmaZamani;
                            document.getElementById("polishZamani").value = uretimInfo.polishBitis
                            document.getElementById("skidNo").value = parca.skidNo;
                            document.getElementById("polishIslemBolge").value = uretimInfo.polishIslemBolge.join(', ');
                            document.getElementById("polishSebebi").value = uretimInfo.polishHataAciklama.join(', ');

                            var cuttedStock = parca.stokNoPolish.replace('/', '-');

                            var cuttedStock2 = cuttedStock + '_1';
                            var newBackgroundImageUrl = `../pictures/${cuttedStock}.png`;
                            var newBackgroundImageUrl2 = `../pictures/${cuttedStock2}.png`;
                            //console.log(newBackgroundImageUrl);
                            // Set the new background image for the .image-grid class
                            document.getElementById('imageGrid1').style.backgroundImage = `url('${newBackgroundImageUrl}')`;
                            document.getElementById('imageGrid2').style.backgroundImage = `url('${newBackgroundImageUrl2}')`;

                            document.getElementById('imageGrid1').style.display = 'grid';
                            document.getElementById('imageGrid2').style.display = 'none';
                            document.getElementById("changeButton").innerHTML = '2. FOTOĞRAFA GEÇ';
                            parca.foto = '1'

                            var isemriText = 'İŞ EMRİ : ' + parca.isemriNoPolish
                            document.getElementById("isemri").innerHTML = isemriText
                            document.getElementById("barkod").value = '';
                        }
                    }
                    else {
                        alert(parca.mlzAdiPolish+" İÇİN, (" + kullanici.makineKodu + ") TEZGAHINDA İŞEMRİ BULUNAMADI VEYA BAKİYESİ YETERSİZ")
                        await temizle();
                        document.getElementById('imageGrid2').style.backgroundImage = `url('../pictures/logo_aplas.png')`;
                        document.getElementById("barkod").value = '';
                        document.getElementById('barkod').focus();
                    }
                })
            } else {
                alert('BARKOD DAHA ÖNCE OKUTULMUŞ');
                await temizle();
                document.getElementById("barkod").value = '';
            }
        }
        else {
            alert("GEÇERSİZ BARKOD")
            await temizle();
            document.getElementById("barkod").value = '';
            document.getElementById('barkod').focus();
            document.getElementById('imageGrid2').style.backgroundImage = `url('../pictures/logo_aplas.png')`;
        }
    } catch (error) {
        console.error('Error in fetchBarkodInfo:', error);
    }
}

// bilgehan canias başlangıç
async function getSicil(sicil, tezgah, callback) {
    $.ajax({
        type: "POST",
        url: "../functions/sicil.php",
        data: { sicil: sicil, tezgah: tezgah },
        success: function (response) {
            // Log the raw response for debugging
            console.log('Raw response:', response);

            // Split the response by new lines to handle multiple rows
            let rows = response.trim().split("\n");


            // Loop through each row and extract the ADI_SOYADI value
            rows.forEach(function (row) {
                // Use regular expression to match ADI_SOYADI value
                let matchName = row.match(/ADI_SOYADI:\s*([^,]+)/);
                if (matchName) {
                    kullanici.adSoyad = matchName[1].trim();
                }

                let matchNumber = row.match(/SICIL:\s*([^,]+)/);
                if (matchNumber) {
                    kullanici.sicilNo = matchNumber[1].trim();
                }
            });

            // Log ADI_SOYADI values for debugging
            console.log('ADI_SOYADI values:', kullanici.adSoyad);

            // Execute the callback function with kullanici.adSoyad as argument
            callback(kullanici.adSoyad.length > 0 ? kullanici.adSoyad : null);
        },
        error: function (jqXHR, textStatus, errorThrown) {
            console.error('AJAX Error:', textStatus, errorThrown);
            console.error('Response Text:', jqXHR.responseText);

            // Execute the callback with null or an appropriate value if there's an error
            callback(null);
        }
    });
}
// bilgehan canias bitiş

// bilgehan canias başlangıç
async function getIsemri(plant, makineKodu, okutulanStok, callback) {
    console.log('plant:', plant, 'makineKodu:', makineKodu, 'okutulanStok:', okutulanStok);
    $.ajax({
        type: "POST",
        url: "../functions/isemri.php",
        data: { plant: plant, makineKodu: makineKodu, okutulanStok: okutulanStok },
        success: function (response) {
            // Log the raw response for debugging
            console.log('Raw response:', response);

            // Split the response by new lines to handle multiple rows
            let rows = response.trim().split("\n");


            // Loop through each row and extract the ADI_SOYADI value
            rows.forEach(function (row) {
                // Use regular expression to match ADI_SOYADI value
                let matchIsemri = row.match(/ISEMRI_NO:\s*([^,]+)/);
                if (matchIsemri) {
                    parca.isemriNoPolish = matchIsemri[1].trim();
                }

                let matchStokno = row.match(/STOKNO:\s*([^,]+)/);
                if (matchStokno) {
                    parca.stokNoPolish = matchStokno[1].trim();
                }

                let matchMlzAdi = row.match(/MLZ_ADI:\s*([^,]+)/);
                if (matchMlzAdi) {
                    parca.mlzAdiPolish = matchMlzAdi[1].trim();
                }

                let onayNo = row.match(/ONAY_NO:\s*([^,]+)/);
                if (onayNo) {
                    parca.onayNo = onayNo[1].trim();
                }

                let isemriBaslangic = row.match(/PLANSTART:\s*([^,]+)/);
                if (isemriBaslangic) {
                    parca.isemriBaslangic = isemriBaslangic[1].trim();
                }

                let isemriBitis = row.match(/PLANEND:\s*([^,]+)/);
                if (isemriBitis) {
                    parca.isemriBitis = isemriBitis[1].trim();
                }

                let kaliteVarMi = row.match(/ISQUALITY:\s*([^,]+)/);
                if (kaliteVarMi) {
                    parca.kaliteKontrolVarMi = kaliteVarMi[1].trim();
                }

                let openDate = row.match(/OPENDATE:\s*([^,]+)/);
                if (openDate) {
                    parca.openDate = openDate[1].trim();
                }

                let qtyinbox = row.match(/QTYINBOX:\s*([^,]+)/);
                if (qtyinbox) {
                    parca.qtyinbox = qtyinbox[1].trim();
                }

                let isemriHedef = row.match(/TARGETOUT:\s*([^,]+)/);
                if (isemriHedef) {
                    parca.isemriHedef = isemriHedef[1].trim();
                }

                let isemriKalan = row.match(/REMAINING:\s*([^,]+)/);
                if (isemriKalan) {
                    parca.isemriKalan = isemriKalan[1].trim();
                }
            });

            // Log ADI_SOYADI values for debugging
            console.log('ISEMRI_NO values:', parca.isemriNoPolish);

            console.log('KALİTE KONTROL İSTENİYOR MU:', parca.kaliteKontrolVarMi);

            // Execute the callback function with kullanici.adSoyad as argument
            callback(parca.isemriNoPolish.length > 0 ? parca.isemriNoPolish : null);
        },
        error: function (jqXHR, textStatus, errorThrown) {
            console.error('AJAX Error:', textStatus, errorThrown);
            console.error('Response Text:', jqXHR.responseText);

            // Execute the callback with null or an appropriate value if there's an error
            callback(null);
        }
    });
}
// bilgehan canias bitiş

// bilgehan canias başlangıç
async function getSebep(plant) {
    $.ajax({
        type: "POST",
        url: "../functions/sebep.php",
        data: { plant: plant },
        success: function (response) {
            // Log the raw response for debugging
            console.log('Raw response:', response);

            // Split the response by new lines to handle multiple rows
            let rows = response.trim().split("\n");

            // Initialize an array to store the rows to be inserted
            let tableRows = '';

            // Loop through each row and extract the data
            rows.forEach(function (row) {
                let match = row.match(/TAN_KODU:\s*([^,]+),\s*ACIKLAMA:\s*(.+)/);
                if (match) {
                    let tanKodu = match[1].trim();
                    let aciklama = match[2].trim();

                    // Append each row to the tableRows string
                    tableRows += `<tr class="selectable-row"><td>${tanKodu}</td><td>${aciklama}</td></tr>`;
                }
            });

            // Log the generated table rows for debugging
            console.log('Generated table rows:', tableRows);

            // Insert the generated rows into the table body
            $('#dataGrid tbody').html(tableRows);

            // Add click event listeners to the new rows
            document.querySelectorAll('.selectable-row').forEach(row => {
                row.addEventListener('click', function () {
                    this.classList.toggle('selected');
                });
            });
        },
        error: function (jqXHR, textStatus, errorThrown) {
            console.error('AJAX Error:', textStatus, errorThrown);
            console.error('Response Text:', jqXHR.responseText);
        }
    });
}
// bilgehan canias bitiş

// bilgehan canias başlangıç
async function getDurusSebep(plant) {
    $.ajax({
        type: "POST",
        url: "../functions/durus_sebep.php",
        data: { plant: plant },
        success: function (response) {
            // Log the raw response for debugging
            console.log('Raw response:', response);

            // Split the response by new lines to handle multiple rows
            let rows = response.trim().split("\n");

            // Initialize an array to store the rows to be inserted
            let tableRows = '';

            // Loop through each row and extract the data
            rows.forEach(function (row) {
                let match = row.match(/DURUS_KODU:\s*([^,]+),\s*ACIKLAMA:\s*(.+)/);
                if (match) {
                    let durusKodu = match[1].trim();
                    let aciklama = match[2].trim();

                    // Append each row to the tableRows string
                    tableRows += `<tr class="selectable-row"><td>${durusKodu}</td><td>${aciklama}</td></tr>`;
                }
            });

            // Log the generated table rows for debugging
            console.log('Generated table rows:', tableRows);

            // Insert the generated rows into the table body
            $('#dataGrid tbody').html(tableRows);

            // Add click event listeners to the new rows
            document.querySelectorAll('.selectable-row').forEach(row => {
                row.addEventListener('click', function () {
                    this.classList.toggle('selected');
                });
            });
        },
        error: function (jqXHR, textStatus, errorThrown) {
            console.error('AJAX Error:', textStatus, errorThrown);
            console.error('Response Text:', jqXHR.responseText);
        }
    });
}
// bilgehan canias bitiş

function saveDurusSebep(kullanici) {
    let data = {
        ...kullanici
    }

    fetch('../functions/durus_kaydet.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams(data)
    })
        .then(response => response.text())
        .then(result => {
            console.log(result);
        })
        .catch(error => {
            console.error('Error:', error);
        });
}

async function uretimKaydet(kullanici, parca) {
    let data = {
        ...kullanici,
        ...parca
    }

    fetch('../functions/uretim.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams(data)
    })
        .then(response => response.text())
        .then(result => {
            console.log(result);
        })
        .catch(error => {
            console.error('Error:', error);
        });
}

async function uretimUpdate(kullanici, parca, uretimInfo) {
    let data = {
        ...kullanici,
        ...parca,
        ...uretimInfo,
    }

    fetch('../functions/uretim_update.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams(data)
    })
        .then(response => response.text())
        .then(result => {
            console.log(result);
        })
        .catch(error => {
            console.error('Error:', error);
        });
}

async function yarimKasaUpdate(parca) {
    const data = new URLSearchParams({
        onayNo: parca.onayNo,          // örn: '01'
        qtyinbox: String(parca.qtyinbox) // örn: 40
    });

    const res = await fetch('../functions/yarim_kasa_update.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString()
    });

    const text = await res.text();
    if (!res.ok) {
        console.error('HTTP', res.status, text);
        throw new Error(text);
    }
    console.log(text);
}


function checkBarcode(barkod, callback) {
    // Create an XMLHttpRequest object
    var xhr = new XMLHttpRequest();

    // Configure it: POST-request to the URL
    xhr.open('POST', '../functions/barkod_kontrol.php', true);
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

    // Define a callback function to handle the response
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 400) {
            // Parse the JSON response
            var response = JSON.parse(xhr.responseText);
            if (response.exists) {
                parca.mukerrer = 1;
            } else {
                parca.mukerrer = 0;
            }
            // Call the callback function with the updated value
            callback(parca.mukerrer);
        } else {
            console.error('Error: ' + xhr.status);
        }
    };

    // Send the request with the barkod
    xhr.send('barkod=' + encodeURIComponent(barkod));
}

async function uretimKaydetMysql(kullanici, parca) {
    console.log('!!!!!!!!!!!!!!girdi!!!!!!!!!')
    let mysqlSicilNo = kullanici.sicilNo;
    let mysqlMiktar = '1';
    let mysqlTezgah = kullanici.makineKodu;
    let mysqlCevrimSuresi = '75';
    let mysqlIsemriNo = parca.onayNo; // bilgehan canias
    let mysqlStatus = '1'; // bilgehan canias
    let mysqlStokNo = parca.stokNoPolish;
    let mysqlVardiya = 'V' + kullanici.shift;
    let mysqlUretimTarihi = getCurrentDateTime();

    var xhr = new XMLHttpRequest();

    // Configure it: POST-request for the URL /insert_data.php
    xhr.open('POST', '../functions/uretim_mysql.php', true);

    // Set the request header
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

    // Define a callback function
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            // Show the result
            console.log(xhr.responseText);
        } else {
            console.error('Error: ' + xhr.statusText);
        }
    };

    // Send the request with the data
    xhr.send(
        'mysqlSicilNo=' + encodeURIComponent(mysqlSicilNo) +
        '&mysqlMiktar=' + encodeURIComponent(mysqlMiktar) +
        '&mysqlTezgah=' + encodeURIComponent(mysqlTezgah) +
        '&mysqlCevrimSuresi=' + encodeURIComponent(mysqlCevrimSuresi) +
        '&mysqlIsemriNo=' + encodeURIComponent(mysqlIsemriNo) +
        '&mysqlStatus=' + encodeURIComponent(mysqlStatus) +
        '&mysqlStokNo=' + encodeURIComponent(mysqlStokNo) +
        '&mysqlVardiya=' + encodeURIComponent(mysqlVardiya) +
        '&mysqlUretimTarihi=' + encodeURIComponent(mysqlUretimTarihi));
}

async function iskartaKaydetMysql(kullanici, parca) {

    let mysqlSicilNo = kullanici.sicilNo;
    let mysqlFKK = '0';
    let mysqlTezgah = kullanici.makineKodu;
    let mysqlIsemriNo = parca.onayNo; // bilgehan canias
    let mysqlStatus = '1'; // bilgehan canias
    let mysqlUretimTarihi = getCurrentDateTime();
    let mysqlSebepKodu = parca.hataKodlari[0];

    var xhr = new XMLHttpRequest();

    // Configure it: POST-request for the URL /insert_data.php
    xhr.open('POST', '../functions/iskarta_mysql.php', true);

    // Set the request header
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

    // Define a callback function
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            // Show the result
            console.log(xhr.responseText);
        } else {
            console.error('Error: ' + xhr.statusText);
        }
    };

    // Send the request with the data
    xhr.send(
        'mysqlSicilNo=' + encodeURIComponent(mysqlSicilNo) +
        '&mysqlSebepKodu=' + encodeURIComponent(mysqlSebepKodu) +
        '&mysqlTezgah=' + encodeURIComponent(mysqlTezgah) +
        '&mysqlIsemriNo=' + encodeURIComponent(mysqlIsemriNo) +
        '&mysqlStatus=' + encodeURIComponent(mysqlStatus) +
        '&mysqlUretimTarihi=' + encodeURIComponent(mysqlUretimTarihi) +
        '&mysqlFKK=' + encodeURIComponent(mysqlFKK));
}


function formatUnixTimestamp(unixTimestamp) {
    const date = new Date(unixTimestamp * 1000); // Convert Unix timestamp to milliseconds

    // Extract date components
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based, so add 1
    const year = date.getFullYear();

    // Extract time components
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    // Format the date and time in DD.MM.YYYY HH:MM:SS
    return `${day}.${month}.${year} ${hours}:${minutes}:${seconds}`;
}

function formatToSqlDateTime(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    const milliseconds = String(date.getMilliseconds()).padStart(3, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
}

function formatToSqlTime7(milliseconds) {
    const totalSeconds = milliseconds / 1000;
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds.toFixed(7))}`;
}

function pad(number) {
    return number < 10 ? '0' + number : number;
}

// bilgehan kutu başlangıç
async function currentCaseInfo(CONFIRMATION) {
    try {
        const response = await fetch('http://server_ip/CurrentCaseInfo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ CONFIRMATION }),
        });

        const data = await response.json();

        // data’nın gerçekten bir dizi olup olmadığını kontrol et
        if (!Array.isArray(data) || data.length === 0) {
            return 0;
        } else {
            return data[0].KASADAKI_PARCA_SAYISI;
        }

    } catch (error) {
        console.error("Error fetching stock data:", error.message);
        return null;
    }
}
// bilgehan kutu bitiş
/*
---------------------------------------------------------------------------------------------------------------------------------------
*/

document.getElementById('barkod').addEventListener('change', function () {
    //await temizle();
    deselectAll();
    var imageURL = '';
    parca.barkod = document.getElementById("barkod").value;
    parca.recete = parca.barkod.split(";")[0];
    parca.stokNo = parca.barkod.split(";")[1];
    parca.isemriNo = parca.barkod.split(";")[2];
    parca.renk = parca.barkod.split(";")[3];
    parca.boyanmaZamani = parca.barkod.split(";")[4];
    console.log(parca.boyanmaZamani, parca.barkod.split(";")[4])
    if (parca.boyanmaZamani && parca.boyanmaZamani.length == 10) {
        parca.boyanmaZamani = formatUnixTimestamp(parca.boyanmaZamani);
        console.log('UNİX tarihi formatlandı')
    }
    parca.skidNo = parca.barkod.split(';').slice(5).join(';').replace(';', '-');
    checkBarcode(parca.barkod, async function (result) {
        console.log(result);
        switch (result) {
            case 1:
                processInfo();
                break;

            case 0:
                if (parca.barkod.length > 1 && parca.stokNo) {
                    getIsemri(kullanici.plant, kullanici.makineKodu, parca.stokNo, async function (name) { // bilgehan canias
                        if (name !== null) {
                            if (parca.qtyinbox == 0) {
                                alert(parca.mlzAdiPolish + " MALZEMESİ İÇİN, KUTU İÇİ MİKTAR TANIMI EKSİK! CANIAS UYGULAMASINDAN TANIM YAPILMALI.")
                                await temizle();
                            }
                            else {
                                // bilgehan kutu başlangıç
                                await hideYarimKasa();
                                if (parca.kaliteKontrolVarMi == 0) {
                                    await showYarimKasa();
                                }
                                document.getElementById("yarimKasa").checked = false
                                parca.yarimKasa = 0;
                                console.log("Yarım kasa mı ? >>>>>>", parca.yarimKasa);
                                let anlıkKutu = await currentCaseInfo(parca.onayNo);
                                document.getElementById("currentCount").textContent = anlıkKutu;
                                document.getElementById("totalCount").textContent = parca.qtyinbox;
                                if (anlıkKutu >= parca.qtyinbox) {
                                    document.getElementById("yarimKasa").disabled = true;
                                } else {
                                    document.getElementById("yarimKasa").disabled = false;
                                }
                                // bilgehan kutu bitiş
                                uretim.start = new Date();
                                parca.islemBaslangic = formatToSqlDateTime(uretim.start);
                                console.log('İşlem ' + parca.islemBaslangic + ' de başladı...');
                                document.getElementById("stokNo").value = parca.stokNo;
                                document.getElementById("renk").value = parca.renk;
                                document.getElementById("boyanmaZamani").value = parca.boyanmaZamani;
                                document.getElementById("skidNo").value = parca.skidNo;
                                var cuttedStock = parca.stokNoPolish.replace('/', '-');

                                var cuttedStock2 = cuttedStock + '_1';
                                var newBackgroundImageUrl = `../pictures/${cuttedStock}.png`;
                                var newBackgroundImageUrl2 = `../pictures/${cuttedStock2}.png`;
                                console.log(newBackgroundImageUrl);
                                // Set the new background image for the .image-grid class
                                document.getElementById('imageGrid1').style.backgroundImage = `url('${newBackgroundImageUrl}')`;
                                document.getElementById('imageGrid2').style.backgroundImage = `url('${newBackgroundImageUrl2}')`;

                                document.getElementById('imageGrid1').style.display = 'grid';
                                document.getElementById('imageGrid2').style.display = 'none';
                                document.getElementById("changeButton").innerHTML = '2. FOTOĞRAFA GEÇ';
                                parca.foto = '1'

                                var isemriText = 'İŞ EMRİ : ' + parca.isemriNoPolish
                                document.getElementById("isemri").innerHTML = isemriText
                                document.getElementById("barkod").value = '';

                                /* if (await checkStock(parca.isemriNoPolish) == true) {
                                    alert(parca.mlzAdiPolish + " PARÇASININ ÜRETİMİ İÇİN KULLANILACAK MALZEME YETERSİZ, EKSİ STOK OLUŞACAKTIR")
                                    await temizle();
                                } */
                            }
                        }
                        else {
                            alert(parca.mlzAdiPolish+" İÇİN, (" + kullanici.makineKodu + ") TEZGAHINDA İŞEMRİ BULUNAMADI VEYA BAKİYESİ YETERSİZ")
                            await temizle();
                            document.getElementById('imageGrid2').style.backgroundImage = `url('../pictures/logo_aplas.png')`;
                            document.getElementById("barkod").value = '';
                            document.getElementById('barkod').focus();
                        }
                    })


                }
                else {
                    alert("GEÇERSİZ BARKOD")
                    await temizle();
                    document.getElementById("barkod").value = '';
                    document.getElementById('barkod').focus();
                    document.getElementById('imageGrid2').style.backgroundImage = `url('../pictures/logo_aplas.png')`;
                }
                break;
        }
    });


});


// Make grid items selectable
document.querySelectorAll('.image-grid div').forEach(item => {
    item.addEventListener('click', () => {
        // Toggle 'selected' class on the clicked item
        item.classList.toggle('selected');

        // Get the area name (text content of the div)
        const areaName = item.textContent;

        // Add or remove the area name from the parca.secilenBolgeler array
        if (item.classList.contains('selected')) {
            // Add the area name if selected
            if (!parca.secilenBolgeler.includes(areaName)) {
                parca.secilenBolgeler.push(areaName);
            }
        } else {
            // Remove the area name if unselected
            const index = parca.secilenBolgeler.indexOf(areaName);
            if (index > -1) {
                parca.secilenBolgeler.splice(index, 1);
            }
        }

        // Log the updated array for debugging
        console.log(parca.secilenBolgeler);
    });
});

function deselectAll() {
    document.querySelectorAll('.image-grid .selected').forEach(item => {
        item.classList.remove('selected');
    });
    // Clear the selected areas array
    parca.secilenBolgeler = [];
    // Log the updated array for debugging
    console.log(parca.secilenBolgeler);
}

document.addEventListener('DOMContentLoaded', (event) => {
    const barkodTextbox = document.getElementById('barkod');

    barkodTextbox.addEventListener('focus', () => {
        barkodTextbox.value = '';
    });
});

document.addEventListener('DOMContentLoaded', (event) => {
    const sicilTextbox = document.getElementById('sicilInput');

    sicilTextbox.addEventListener('focus', () => {
        sicilTextbox.value = '';
    });
});

// Popup functionality
document.getElementById('girisButton').addEventListener('click', function () {
    document.getElementById('popup').style.display = 'block';
    document.getElementById('sicilInput').focus();
});

document.querySelector('.close-button').addEventListener('click', function () {
    document.getElementById('popup').style.display = 'none';
});

document.querySelector('.close-button-sebep').addEventListener('click', function () {
    document.getElementById('popupSebep').style.display = 'none';
});

document.querySelector('.close-button-durus').addEventListener('click', function () {
    document.getElementById('popupDurus').style.display = 'none';
});




document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('barkod').focus();
});

document.getElementById('girisKaydet').addEventListener('click', function () {
    kullanici.sicilNo = document.getElementById("sicilInput").value;

    if (kullanici.sicilNo.length < 1) {
        alert("SİCİL NUMARANIZI GİRİNİZ")
        document.getElementById('sicilInput').focus();
    }
    else {
        // bilgehan canias başlangıç
        switch (kullanici.lokasyon) {
            case "A1":
                kullanici.makineKodu = ''
                break;

            case "A2":
                kullanici.makineKodu = 'BYH-PAST-POL'
                break;

            case "A3":
                kullanici.makineKodu = 'BOY-A3-002'
                break;
        }

        getSicil(kullanici.sicilNo, kullanici.makineKodu, function (name) {
            if (name !== null) {
                document.getElementById("sicilText").innerHTML = name;
                console.log("KULLANICI >>>>>>>>>>>>>>>>>> " + kullanici.adSoyad, kullanici.sicilNo, kullanici.lokasyon)
                kullanici.adSoyad = name;
                document.getElementById('popup').style.display = 'none';
                document.getElementById('content').style.display = 'flex';
                document.getElementById('content2').style.display = 'flex';
                document.getElementById("sicilInput").value = "";
                document.getElementById("baslik").innerHTML = 'POLİŞ ' + kullanici.lokasyon


                document.getElementById("makine").innerHTML = kullanici.makineKodu;
                document.getElementById('barkod').focus();
            }
            else {
                alert("SİCİL BULUNAMADI")
                document.getElementById('sicilInput').value = '';
                document.getElementById('sicilInput').focus();
            }
        });
        // bilgehan canias bitiş
    }
});

document.getElementById('cikisButton').addEventListener('click', function () {
    cikis();
});

document.getElementById('durusButton').addEventListener('click', async function () {

    await temizle();

    document.getElementById('popupDurus').style.display = 'block';
    document.querySelectorAll('.selectable-row').forEach(row => {
        row.addEventListener('click', function () {
            this.classList.toggle('selected');
        });
    });
    let sebepler = getDurusSebep(kullanici.plant); // bilgehan canias
    console.log(sebepler);

});


document.getElementById('changeButton').addEventListener('click', function () {
    console.log('DEĞİŞTİR! grid!!')
    switch (parca.foto) {
        case "1":
            document.getElementById('imageGrid2').style.display = 'grid';
            document.getElementById('imageGrid1').style.display = 'none';
            document.getElementById("changeButton").innerHTML = '1. FOTOĞRAFA GEÇ';
            parca.foto = '2'
            break;

        case "2":
            document.getElementById('imageGrid1').style.display = 'grid';
            document.getElementById('imageGrid2').style.display = 'none';
            document.getElementById("changeButton").innerHTML = '2. FOTOĞRAFA GEÇ';
            parca.foto = '1'
            break;
    }
});

// bilgehan canias başlangıç yarım kasa
document.getElementById("yarimKasa").addEventListener("change", function () {
    if (this.checked) {
        parca.yarimKasa = 1;
    } else {
        parca.yarimKasa = 0;
    }
    console.log("yarimKasa =", parca.yarimKasa);
});
// bilgehan canias başlangıç yarım kasa

document.getElementById('clearButton').addEventListener('click', async function () {
    await temizle();
    document.getElementById('barkod').focus();
});

document.getElementById('okButton').addEventListener('click', async function () {
    if (!parca.stokNo || !parca.renk || !parca.boyanmaZamani) {
        alert("BARKOD OKUTUNUZ")
        document.getElementById('barkod').focus();
    }
    else if (uretimInfo.kaliteDurumId == 2) {
        alert("BU PARÇA KALİTE KONTROLÜNDE KUSURLU BULUNDU, SADECE POLISH VEYA ISKARTA İŞLEMİ YAPILABİLİR.")
    }
    else if (checkBolge()) {
        alert("OK PARÇANIN BÖLGE SEÇİMİ OLAMAZ")
    }
    else if (!parca.isemriNoPolish || parca.isemriNoPolish.length < 2 || !parca.stokNo || parca.stokNo.length < 2) {
        alert("İŞ EMRİ BİLGİSİ ALINAMADI, TEMİZLEYİP TEKRAR DENEYİNİZ.")
    }
    else {

        // bilgehan canias başlangıç
        /* if (await checkStock(parca.isemriNoPolish) == true) {
            alert(parca.mlzAdiPolish + " PARÇASININ ÜRETİMİ İÇİN KULLANILACAK MALZEME YETERSİZ, EKSİ STOK OLUŞACAKTIR")
        } */
        // bilgehan canias bitiş

        if (!kullanici.sicilNo || kullanici.sicilNo.trim().length < 2) {
            kullanici.sicilNo = '001'
        }
        console.log("YARIM KASA MI ? ==> " + parca.yarimKasa);
        parca.islem = 'OK';
        parca.islemSonuc = 'OK';
        uretim.end = new Date();
        parca.islemBitis = formatToSqlDateTime(uretim.end);
        parca.islemSuresi = formatToSqlTime7(uretim.end - uretim.start);
        console.log('İşlem ' + parca.islemBitis + ' de tamamlandı. Geçen süre : ' + parca.islemSuresi);

        await uretimKaydet(kullanici, parca)
        await uretimKaydetMysql(kullanici, parca)
        // bilgehan canias başlangıç yarım kasa
        if (parca.yarimKasa == 1) {
            await yarimKasaUpdate({
                onayNo: parca.onayNo,
                qtyinbox: parca.qtyinbox
            });
        }
        // bilgehan canias bitiş yarım kasa

        sayac.uretimVardiya = sayac.uretimVardiya + 1;
        document.getElementById("okCounter").innerHTML = sayac.uretimVardiya.toString();
        document.getElementById("barkod").value = '';
        await temizle();
        deselectAll();
        document.getElementById('barkod').focus();
        document.getElementById('imageGrid2').style.backgroundImage = `url('../pictures/logo_aplas.png')`;
        uretim.kalanSure = 15 * 60;
    }

});

document.getElementById('polishButton').addEventListener('click', function () {

    if (!parca.stokNo || !parca.renk || !parca.boyanmaZamani) {
        alert("BARKOD OKUTUNUZ")
        document.getElementById('barkod').focus();
    }
    else if (!checkBolge()) {
        alert("POLİŞ SEÇİLMEDEN ÖNCE İŞLEM YAPILACAK BÖLGE SEÇİLMELİ")
    }
    else {
        document.getElementById('popupSebep').style.display = 'block';
        document.querySelectorAll('.selectable-row').forEach(row => {
            row.addEventListener('click', function () {
                this.classList.toggle('selected');
            });
        });
        parca.islem = 'POLISH';
        let sebepler = getSebep(kullanici.plant); // bilgehan canias
        console.log(sebepler);
    }
});

document.getElementById('iskartaButton').addEventListener('click', function () {

    if (!parca.stokNo || !parca.renk || !parca.boyanmaZamani) {
        alert("BARKOD OKUTUNUZ")
        document.getElementById('barkod').focus();
    }
    else if (!checkBolge()) {
        alert("ISKARTA SEÇİLMEDEN ÖNCE İŞLEM YAPILACAK BÖLGE SEÇİLMELİ")
    }
    else {
        document.getElementById('popupSebep').style.display = 'block';
        document.querySelectorAll('.selectable-row').forEach(row => {
            row.addEventListener('click', function () {
                this.classList.toggle('selected');
            });
        });
        parca.islem = 'ISKARTA';
        parca.islemSonuc = 'ISKARTA';
        let sebepler = getSebep(kullanici.plant); // bilgehan canias
        console.log(sebepler);
    }
});

document.getElementById('basariliPolish').addEventListener('click', async function () {
    uretim.end = new Date();
    console.log("YARIM KASA MI ? ==> " + parca.yarimKasa);
    parca.islemBitis = formatToSqlDateTime(uretim.end);
    parca.islemSuresi = formatToSqlTime7(uretim.end - uretim.start);
    console.log('İşlem ' + parca.islemBitis + ' de tamamlandı. Geçen süre : ' + parca.islemSuresi);
    parca.islemSonuc = 'OK';

    console.log('KALITE DURUM ID >>>>>>> ' + uretimInfo.kaliteDurumId)

    if (!kullanici.sicilNo || kullanici.sicilNo.trim().length < 2) {
        kullanici.sicilNo = '001'
    }
    if (uretimInfo.kaliteDurumId == 2) {
        uretimInfo.kaliteDurumId = 0;

        await uretimUpdate(kullanici, parca, uretimInfo)

        sayac.polishReworkVardiya = sayac.polishReworkVardiya + 1;
        document.getElementById("polishReworkCounter").innerHTML = sayac.polishReworkVardiya.toString();
    } else {

        // bilgehan canias başlangıç
        /* if (await checkStock(parca.isemriNoPolish) == true) {
            alert(parca.mlzAdiPolish + " PARÇASININ ÜRETİMİ İÇİN KULLANILACAK MALZEME YETERSİZ, EKSİ STOK OLUŞACAKTIR")
        } */
        // bilgehan canias bitiş

        await uretimKaydet(kullanici, parca);
        await uretimKaydetMysql(kullanici, parca)
        // bilgehan canias başlangıç yarım kasa
        if (parca.yarimKasa == 1) {
            await yarimKasaUpdate({
                onayNo: parca.onayNo,
                qtyinbox: parca.qtyinbox
            });
        }
        // bilgehan canias bitiş yarım kasa

        sayac.polishOkVardiya = sayac.polishOkVardiya + 1;
        document.getElementById("polishOkCounter").innerHTML = sayac.polishOkVardiya.toString();

        //}

    }


    // Close the popup after collecting the data
    document.getElementById('popupSonuc').style.display = 'none';
    document.getElementById("barkod").value = '';
    await temizle();
    deselectAll();
    document.getElementById('barkod').focus();
    document.getElementById('imageGrid2').style.backgroundImage = `url('../pictures/logo_aplas.png')`;
    uretim.kalanSure = 15 * 60;
});

document.getElementById('basarisizPolish').addEventListener('click', async function () {
    uretim.end = new Date();
    console.log("YARIM KASA MI ? ==> " + parca.yarimKasa);
    parca.islemBitis = formatToSqlDateTime(uretim.end);
    parca.islemSuresi = formatToSqlTime7(uretim.end - uretim.start);
    console.log('İşlem ' + parca.islemBitis + ' de tamamlandı. Geçen süre : ' + parca.islemSuresi);
    parca.islemSonuc = 'ISKARTA';


    if (!kullanici.sicilNo || kullanici.sicilNo.trim().length < 2) {
        kullanici.sicilNo = '001'
    }
    if (uretimInfo.kaliteDurumId == 2) {
        uretimInfo.kaliteDurumId = 0;
        await uretimUpdate(kullanici, parca, uretimInfo)
        await iskartaKaydetMysql(kullanici, parca)
        sayac.polishIskartaVardiya = sayac.polishIskartaVardiya + 1;
        document.getElementById("polishIskartaCounter").innerHTML = sayac.polishIskartaVardiya.toString();
    } else {
        await uretimKaydet(kullanici, parca);
        await uretimKaydetMysql(kullanici, parca)
        await iskartaKaydetMysql(kullanici, parca)
        // bilgehan canias başlangıç yarım kasa
        if (parca.yarimKasa == 1) {
            await yarimKasaUpdate({
                onayNo: parca.onayNo,
                qtyinbox: parca.qtyinbox
            });
        }
        // bilgehan canias bitiş yarım kasa
        sayac.polishIskartaVardiya = sayac.polishIskartaVardiya + 1;
        document.getElementById("polishIskartaCounter").innerHTML = sayac.polishIskartaVardiya.toString();
    }



    // Close the popup after collecting the data
    document.getElementById('popupSonuc').style.display = 'none';
    document.getElementById("barkod").value = '';
    await temizle();
    deselectAll();
    document.getElementById('barkod').focus();
    document.getElementById('imageGrid2').style.backgroundImage = `url('../pictures/logo_aplas.png')`;
    uretim.kalanSure = 15 * 60;
});

document.getElementById('sebepKaydet').addEventListener('click', async function () {
    let selectedRows = document.querySelectorAll('.selectable-row.selected');
    parca.hataKodlari = [];
    parca.hataAciklama = [];
    let objectArray = [];
    selectedRows.forEach(row => {
        let rowData = {
            TAN_KODU: row.cells[0].textContent,
            ACIKLAMA: row.cells[1].textContent,
        };
        objectArray.push(rowData);
        parca.hataKodlari = objectArray.map(obj => obj.TAN_KODU);
        parca.hataAciklama = objectArray.map(obj => obj.ACIKLAMA);
    });

    if (!parca.hataKodlari[0] || !parca.hataAciklama[0]) {
        alert('HATA KODU SEÇİNİZ')

    }
    else if (!parca.isemriNoPolish || parca.isemriNoPolish.length < 2 || !parca.stokNo || parca.stokNo.length < 2 || parca.hataKodlari == 'undefined' || parca.hataKodlari[0] == 'undefined') {
        alert("İŞ EMRİ BİLGİSİ ALINAMADI, TEMİZLEYİP TEKRAR DENEYİNİZ.")
    }
    else if (!kullanici.sicilNo || kullanici.sicilNo < 2) {
        alert("SİCİL BİLGİSİ BULUNAMADI. ÇIKIŞ YAPIP TEKRAR GİRİNİZ.")
    }
    else if (uretimInfo.kaliteDurumId == 2) {
        switch (parca.islem) {
            case "POLISH":
                document.getElementById('popupSebep').style.display = 'none';
                document.getElementById('popupSonuc').style.display = 'block';
                break;

            case "ISKARTA":
                uretim.end = new Date();
                console.log("YARIM KASA MI ? ==> " + parca.yarimKasa);
                parca.islemBitis = formatToSqlDateTime(uretim.end);
                parca.islemSuresi = formatToSqlTime7(uretim.end - uretim.start);
                console.log('İşlem ' + parca.islemBitis + ' de tamamlandı. Geçen süre : ' + parca.islemSuresi);
                uretimInfo.kaliteDurumId = 0;

                if (!kullanici.sicilNo || kullanici.sicilNo.trim().length < 2) {
                    kullanici.sicilNo = '001'
                }

                await uretimKaydetMysql(kullanici, parca)
                await iskartaKaydetMysql(kullanici, parca)
                await uretimUpdate(kullanici, parca, uretimInfo)

                sayac.iskartaVardiya = sayac.iskartaVardiya + 1;
                document.getElementById("iskartaCounter").innerHTML = sayac.iskartaVardiya.toString();

                // Close the popup after collecting the data
                document.getElementById('popupSebep').style.display = 'none';
                document.getElementById("barkod").value = '';
                await temizle();
                deselectAll();
                document.getElementById('barkod').focus();
                document.getElementById('imageGrid2').style.backgroundImage = `url('../pictures/logo_aplas.png')`;
                uretim.kalanSure = 15 * 60;
                break;
        }
    }
    else {
        switch (parca.islem) {
            case "POLISH":
                document.getElementById('popupSebep').style.display = 'none';
                document.getElementById('popupSonuc').style.display = 'block';
                break;

            case "ISKARTA":
                uretim.end = new Date();
                parca.islemBitis = formatToSqlDateTime(uretim.end);
                parca.islemSuresi = formatToSqlTime7(uretim.end - uretim.start);
                console.log('İşlem ' + parca.islemBitis + ' de tamamlandı. Geçen süre : ' + parca.islemSuresi);

                if (!kullanici.sicilNo || kullanici.sicilNo.trim().length < 2) {
                    kullanici.sicilNo = '001'
                }
                await uretimKaydet(kullanici, parca)
                // bilgehan canias başlangıç yarım kasa
                if (parca.yarimKasa == 1) {
                    await yarimKasaUpdate({
                        onayNo: parca.onayNo,
                        qtyinbox: parca.qtyinbox
                    });
                }
                // bilgehan canias bitiş yarım kasa
                await iskartaKaydetMysql(kullanici, parca)
                await uretimKaydetMysql(kullanici, parca)

                sayac.iskartaVardiya = sayac.iskartaVardiya + 1;
                document.getElementById("iskartaCounter").innerHTML = sayac.iskartaVardiya.toString();

                // Close the popup after collecting the data
                document.getElementById('popupSebep').style.display = 'none';
                document.getElementById("barkod").value = '';
                await temizle();
                deselectAll();
                document.getElementById('barkod').focus();
                document.getElementById('imageGrid2').style.backgroundImage = `url('../pictures/logo_aplas.png')`;
                uretim.kalanSure = 15 * 60;
                break;
        }

    }

});

document.getElementById('durusKaydet').addEventListener('click', function () {
    let selectedRows = document.querySelectorAll('.selectable-row.selected');
    kullanici.durusKodlari = [];
    kullanici.durusAciklama = [];
    let objectArray = [];
    selectedRows.forEach(row => {
        let rowData = {
            DURUS_KODU: row.cells[0].textContent,
            ACIKLAMA: row.cells[1].textContent,
        };
        objectArray.push(rowData);
        kullanici.durusKodlari = objectArray.map(obj => obj.DURUS_KODU);
        kullanici.durusAciklama = objectArray.map(obj => obj.ACIKLAMA);
    });

    if (!kullanici.durusKodlari[0]) {
        alert('DURUŞ KODU SEÇİNİZ')

    }
    else {
        uretim.durusStart = new Date();
        kullanici.durusBaslangic = formatToSqlDateTime(uretim.durusStart);
        console.log('İşlem ' + kullanici.durusBaslangic + ' de başladı...');

        // Close the popup after collecting the data
        document.getElementById('popupDurus').style.display = 'none';
        document.getElementById('screen').style.display = 'none';
        document.getElementById('durusScreen').style.display = 'flex';
        deselectAll();
        durusTime();
        uretim.kalanSure = -1;
    }

});


document.getElementById('durusBitirButton').addEventListener('click', async function () {
    uretim.durusEnd = new Date();
    kullanici.durusBitis = formatToSqlDateTime(uretim.durusEnd);
    kullanici.durusSuresi = formatToSqlTime7(uretim.durusEnd - uretim.durusStart);

    console.log("DURUŞ BAŞLANGICI : " + kullanici.durusBaslangic);
    console.log("DURUŞ BİTİŞİ : " + kullanici.durusBitis);
    console.log("DURUŞ SÜRESİ : " + kullanici.durusSuresi);

    saveDurusSebep(kullanici);
    document.getElementById('screen').style.display = 'flex';
    document.getElementById('durusScreen').style.display = 'none';
    document.getElementById('popupSonuc').style.display = 'none';

    await temizle();

    document.getElementById("barkod").value = '';
    document.getElementById('barkod').focus();
    uretim.kalanSure = 15 * 60;

});

window.onclick = function (event) {
    var popup = document.getElementById('popup');
    var popupSebep = document.getElementById('popupSebep');
    if (event.target == popup) {
        popup.style.display = 'none';
    }
    else if (event.target == popupSebep) {
        popupSebep.style.display = 'none';
    }
};

window.onload = function () {
    updateTime();
    startIntervals();
}