<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Polisaj Ekranı</title>
    <link rel="stylesheet" href="../css/styles.css"> 
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js"></script>
</head>
<body>
<div id="durusScreen" style="display: none;">
<div class="durus-text" style="top: 17%; left: 50%; transform: translate(-50%, 50%);" id="duration"></div>
<div class="durus-text" style="top: 25%; left: 50%; transform: translate(-50%, 50%);" id="durusSebebi"></div>
<button class="button durus bitir" style="top: 35%; left: 50%; transform: translate(-50%, 50%);" id="durusBitirButton";>DURUŞU BİTİR</button>
</div>
<div id="screen"">
    <!-- Top Buttons -->
    <button class="button green" style="top: 10px; left: 10px;" id="girisButton">GİRİŞ</button>
    <button class="button red" style="top: 10px; right: 10px;" id="cikisButton">ÇIKIŞ</button>
    
    <div class="date-time" style="top: 15px; left: 160px; transform: translateX(0%);" id="sicilText">SİCİL GİRİŞİ YAPILMADI</div>
    <div class="date-time" style="top: 15px; left: 50%; transform: translateX(-50%);" id="baslik">KALİTE KONTROL</div>
    <div class="date-time" style="top: 40px; left: 50%; transform: translateX(-50%);" id="clock"></div>
    <div class="date-time" style="top: 65px; left: 50%; transform: translateX(-50%);" id="makine"></div>
    
    <!-- Horizontal Line -->
    <hr class="horizontal-line">

    <div id="content" style = "display:none">
        <button class="button yellow" style="top: 10px; right: 150px;" id = "durusButton">DURUŞ</button>
        <input id="barkod" type="text" class="textbox" style="top: 15%; left: 10%; transform: translateX(-50%); width: 230px;" placeholder="Barkod">
        <input id="stokNo" type="text" class="textbox" style="top: 15%; left: 26%; transform: translateX(-50%); width: 230px;" placeholder="Stok no" readonly>
        <input id="renk" type="text" class="textbox" style="top: 15%; left: 42%; transform: translateX(-50%); width: 230px;" placeholder="Renk" readonly>
        <input id="skidNo" type="text" class="textbox" style="top: 15%; left: 58%; transform: translateX(-50%); width: 230px;" placeholder="Skid no - Askı no" readonly>
        <input id="boyanmaZamani" type="text" class="textbox" style="top: 15%; left: 74%; transform: translateX(-50%); width: 230px;" placeholder="Boyanma Zamanı" readonly>
        <input id="polishZamani" type="text" class="textbox" style="top: 15%; left: 90%; transform: translateX(-50%); width: 230px;" placeholder="Polish Zamanı" readonly>
        <div class="is-emri" style="top: 40px; left: 160px; transform: translateX(0%);" id="isemri">Boyahane Barkodu Okutunuz...</div>

        <input 
        type="checkbox" 
        id="yarimKasa" 
        name="yarimKasa" 
        value="1" 
        style="position: absolute; top: 65px; left: 155px; transform: translateX(0%); display: none;" 
        disabled
        >
        <label 
        for="yarimKasa" 
        id="yarimKasaLabel"
        style="position: absolute; top: 65px; left: 175px; display: none; color: gray;"
        >
        Yarım kasa -  
        Anlık kutu durumu <span id="currentCount">0</span>/<span id="totalCount">0</span>
        </label>

        <div id="infoBox" class="info-box">
    This is an info box that will fade out.
</div>

<div id="content2" style = "display:none">
        
        <input id="polishIslemBolge" type="text" class="textbox" style="top: 21%; left: 42%; transform: translateX(-50%); width: 230px;" placeholder="Polish Bölgesi" readonly>
        <input id="polishSebebi" type="text" class="textbox" style="top: 21%; left: 58%; transform: translateX(-50%); width: 230px;" placeholder="Polish Sebebi" readonly>

</div>
        <!-- Image Grid -->
        <div class="image-grid" style="top: 27%; left: 50%; transform: translateX(-50%);" id="imageGrid1">
            <div id="grid-item-1">A1</div>
            <div id="grid-item-2">A2</div>
            <div id="grid-item-3">A3</div>
            <div id="grid-item-4">A4</div>
            <div id="grid-item-5">A5</div>
            <div id="grid-item-6">B1</div>
            <div id="grid-item-7">B2</div>
            <div id="grid-item-8">B3</div>
            <div id="grid-item-9">B4</div>
            <div id="grid-item-10">B5</div>
            <div id="grid-item-11">C1</div>
            <div id="grid-item-12">C2</div>
            <div id="grid-item-13">C3</div>
            <div id="grid-item-14">C4</div>
            <div id="grid-item-15">C5</div>
            <div id="grid-item-16">D1</div>
            <div id="grid-item-17">D2</div>
            <div id="grid-item-18">D3</div>
            <div id="grid-item-19">D4</div>
            <div id="grid-item-20">D5</div>
        </div>

        <div class="image-grid" style="top: 27%; left: 50%; transform: translateX(-50%); display:none" id="imageGrid2">
            <div id="grid-item-1">E1</div>
            <div id="grid-item-2">E2</div>
            <div id="grid-item-3">E3</div>
            <div id="grid-item-4">E4</div>
            <div id="grid-item-5">E5</div>
            <div id="grid-item-6">F1</div>
            <div id="grid-item-7">F2</div>
            <div id="grid-item-8">F3</div>
            <div id="grid-item-9">F4</div>
            <div id="grid-item-10">F5</div>
            <div id="grid-item-11">G1</div>
            <div id="grid-item-12">G2</div>
            <div id="grid-item-13">G3</div>
            <div id="grid-item-14">G4</div>
            <div id="grid-item-15">G5</div>
            <div id="grid-item-16">H1</div>
            <div id="grid-item-17">H2</div>
            <div id="grid-item-18">H3</div>
            <div id="grid-item-19">H4</div>
            <div id="grid-item-20">H5</div>
        </div>
        <!-- Bottom Buttons -->
        <button class="button change" style="top: 21%; left: 76%; transform: translateX(-50%);" id="changeButton">2. FOTOĞRAFA GEÇ</button>
        <button class="button change" style="top: 21%; left: 24%; transform: translateX(-50%);" id="clearButton">TEMİZLE</button>

        <div class="counter-tab" style="left: 200px; bottom: 90px; transform: translateX(-50%);"">
        <div class="counter-title">
        <button class="button blue" style="bottom: 50%; left: 50%; transform: translate(-50%, 50%); background-color: #6af16e;" id="okButton">OK</button>
        </div>
        <div class="counter-value" id="okCounter">0</div>
        </div>

        <div class="counter-tab" style="bottom: 90px; left: 50%; transform: translateX(-50%); background-color: rgb(105, 217, 254);">
        <div class="counter-title">
        <button class="button blue" style="bottom: 50%; left: 50%; transform: translate(-50%, 50%);" id="polishButton";>POLISH</button>
        </div>
        <div class="counter-polish-ok-value" id="polishOkCounter">0</div>
        <div class="counter-polish-rework-value" id="polishReworkCounter">0</div>
        <div class="counter-polish-iskarta-value" id="polishIskartaCounter">0</div>
        </div>

        <div class="counter-tab" style="bottom: 90px; right: -100px; transform: translateX(-50%); background-color: red;">
        <div class="counter-title">
        <button class="button blue" style="bottom: 50%; left: 50%; transform: translate(-50%, 50%); background-color: #6af16e; background-color: lightcoral;" id="iskartaButton">ISKARTA</button>
        </div>
        <div class="counter-value" id="iskartaCounter">0</div>
        </div>
    </div>

    <div id="popup" style="
    display: none; 
    position: fixed; 
    z-index: 1; 
    left: 0; 
    top: 0; 
    width: 100%; 
    height: 100%; 
    background-color: rgba(0,0,0,0.4);
    ">
        <div class="popup-content" style="
        background-color: #fefefe;
        padding: 20px;
        border: 10px solid #32cd32;
        border-radius: 20px;
        width: 40%;
        height: 30%;
        max-width: 1000px;
        position: absolute;
        top: -50px;
        left: 50%;
        transform: translateX(-50%);
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        ">
            <span class="close-button" style="
            color: #aaa; 
            float: right; 
            font-size: 28px; 
            font-weight: bold;
            ">
            &times;
            </span>
            <button class="button save" style="
            top: 50px; 
            right: -50px; 
            transform: translate(-50%, 50%);
            " id="girisKaydet">KAYDET</button>
            <input type="text" class="textbox" placeholder="Personel Kartınızı Okutunuz..." id="sicilInput">

        </div>
    </div>

    <div id="popupSebep">
    <div class="popup-content-sebep">
        <span class="close-button-sebep">&times;</span>
        <div class="data-grid-container">
            <table id="dataGrid">
                <thead>
                    <tr>
                        <th>TAN_KODU</th>
                        <th>ACIKLAMA</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- Temporary data rows -->
                    <tr class="selectable-row">
                        <td>1</td>
                        <td>Data 1</td>
                    </tr>
                    <tr class="selectable-row">
                        <td>2</td>
                        <td>Data 3</td>
                    </tr>
                    <tr class="selectable-row">
                        <td>3</td>
                        <td>Data 5</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <button class="button save" style="top: -10%; right: 0%; transform: translate(-50%, 50%);" id="sebepKaydet">Hata kaydet</button>
    </div>
    </div>

    <div id="popupDurus">
    <div class="popup-content-durus">
        <span class="close-button-durus">&times;</span>
        <div class="data-grid-container">
            <table id="dataGrid">
                <thead>
                    <tr>
                        <th>DURUS_KODU</th>
                        <th>ACIKLAMA</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- Temporary data rows -->
                    <tr class="selectable-row">
                        <td>1</td>
                        <td>DURUS 1</td>
                    </tr>
                    <tr class="selectable-row">
                        <td>2</td>
                        <td>DURUS 3</td>
                    </tr>
                    <tr class="selectable-row">
                        <td>3</td>
                        <td>DURUS 5</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <button class="button save" style="top: -10%; right: 0%; transform: translate(-50%, 50%);" id="durusKaydet">DURUŞ KAYDET</button>
    </div>
    </div>

    <div id="popupSonuc">
    <div class="popup-content-sonuc">
        <span class="close-button-sonuc">&times;</span>

            <div class="sonuc-sorgu">POLİŞ İŞLEMİ SONRASI PARÇANIN DURUMU NEDİR ?</div>
            <button class="button ok" style="bottom: 10px; left: 10px;" id="basariliPolish">OK</button>
            <button class="button iskarta" style="bottom: 10px; right: 10px;" id="basarisizPolish">ISKARTA</button>

    </div>
    </div>
</div>
    <div class="footer">
        <span style="color: #0000A8;">Bilgehan</span>
        <span id="badge"></span>
    </div>

    <script src="index.js">

    </script>
</body>
</html>
