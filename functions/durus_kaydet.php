<?php

include('filepath');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $sicilNo = $_POST['sicilNo'];
    $adSoyad = $_POST['adSoyad'];
    $makineKodu = $_POST['makineKodu'];
    $durusBaslangic = $_POST['durusBaslangic'];
    $durusBitis = $_POST['durusBitis'];
    $durusSuresi = $_POST['durusSuresi'];
    $durusKodlari = json_encode($_POST['durusKodlari'], JSON_UNESCAPED_UNICODE); // Converting array to JSON string
    $durusAciklama = json_encode($_POST['durusAciklama'], JSON_UNESCAPED_UNICODE); // Converting array to JSON string
    $lokasyon = basename($_POST['lokasyon']);
    $vardiya = $_POST['shift'];


    $sql = "INSERT INTO DURUS_{$lokasyon} (SICIL_NO, SICIL_ADI_SOYADI, TEZGAH, DURUS_KODU, DURUS_SEBEBI, DURUS_BASLANGIC, DURUS_BITIS, DURUS_SURESI, VARDIYA) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    $params = array($sicilNo, $adSoyad, $makineKodu, $durusKodlari, $durusAciklama, $durusBaslangic, $durusBitis, $durusSuresi, $vardiya );

    $stmt = sqlsrv_query($conn_uvt, $sql, $params);

    if ($stmt === false) {
        die(print_r(sqlsrv_errors(), true));
    } else {
        echo "Record inserted successfully";
    }

    sqlsrv_free_stmt($stmt);
}

sqlsrv_close($conn_uvt);
?>

