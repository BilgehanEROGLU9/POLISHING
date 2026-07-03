<?php
//bilgehan canias başlangıç
// Set the content type to UTF-8 to ensure proper character encoding
header('Content-Type: text/html; charset=utf-8');

// Include the database connection file
include('filepath');

// Set the database connection to use UTF-8
sqlsrv_query($conn_uvt, "SET NAMES 'utf8'");
sqlsrv_query($conn_uvt, "SET CHARACTER SET utf8");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $sicilNo = $_POST['sicilNo'];
    $adSoyad = $_POST['adSoyad'];
    $vardiya = $_POST['shift'];
    $lokasyon = $_POST['lokasyon'];
    $makineKodu = $_POST['makineKodu'];
    $barkod = $_POST['barkod'];
    $stokNo = $_POST['stokNo'];
    $isemriNoPolish = $_POST['isemriNoPolish'];
    $renk = $_POST['renk'];
    $skidNo = $_POST['skidNo'];
    $boyanmaZamani = $_POST['boyanmaZamani'];
    $recete = $_POST['recete'];
    $islem = $_POST['islem'];
    $islemSonuc = $_POST['islemSonuc'];
    $hataKodlari = json_encode($_POST['hataKodlari'], JSON_UNESCAPED_UNICODE); // Include this option to preserve UTF-8 encoding
    $hataAciklama = json_encode($_POST['hataAciklama'], JSON_UNESCAPED_UNICODE);
    $secilenBolgeler = json_encode($_POST['secilenBolgeler'], JSON_UNESCAPED_UNICODE);
    $islemBaslangic = $_POST['islemBaslangic'];
    $islemBitis = $_POST['islemBitis'];
    $islemSuresi = $_POST['islemSuresi'];
    $onayNo = $_POST['onayNo'];
    $isemriBaslangic = $_POST['isemriBaslangic'];
    $isemriBitis = $_POST['isemriBitis'];
    $kaliteKontrolVarMi = $_POST['kaliteKontrolVarMi'];
    $openDate = $_POST['openDate'];
    $qtyinbox = $_POST['qtyinbox'];
    $isemriHedef = $_POST['isemriHedef'];
    $isemriKalan = $_POST['isemriKalan'];
    $yarimKasa = $_POST['yarimKasa'];
    
    $sql = "INSERT INTO POLISAJ_A3 (OKUTULAN_BARKOD, STOK_NO, ISEMRI_NO, SICIL_NO, SICIL_ADI_SOYADI, VARDIYA, ISLEM, HATA_KODU, ISLEM_BOLGE, SKID_NO, TEZGAH, ISLEM_BASLANGIC, ISLEM_BITIS, ISLEM_SURESI, SONUC, RECETE, HATA_ACIKLAMA, KONTROL_ISLEMI_VAR, CONFIRMATION, WORKSTART, WORKEND, CONFIRMDATE, QTYINBOX, HEDEF_MIKTAR, KALAN_MIKTAR, YARIM_KASA) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    $params = array($barkod, $stokNo, $isemriNoPolish, $sicilNo, $adSoyad, $vardiya, $islem, $hataKodlari, $secilenBolgeler, $skidNo, $makineKodu, $islemBaslangic, $islemBitis, $islemSuresi, $islemSonuc, $renk, $hataAciklama, $kaliteKontrolVarMi, $onayNo, $isemriBaslangic, $isemriBitis, $openDate, $qtyinbox, $isemriHedef, $isemriKalan, $yarimKasa);

    $stmt = sqlsrv_query($conn_uvt, $sql, $params);

    if ($stmt === false) {
        die(print_r(sqlsrv_errors(), true));
    } else {
        echo "Record inserted successfully";
    }

    sqlsrv_free_stmt($stmt);
}

sqlsrv_close($conn_uvt);
//bilgehan canias bitiş
?>
