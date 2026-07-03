<?php

// Set the content type to UTF-8 to ensure proper character encoding
header('Content-Type: text/html; charset=utf-8');

// Include the database connection file
include('filepath');

// Set the database connection to use UTF-8
sqlsrv_query($conn_uvt, "SET NAMES 'utf8'");
sqlsrv_query($conn_uvt, "SET CHARACTER SET utf8");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $kaliteDurumId = $_POST['kaliteDurumId'];
    $islemBolge = json_encode($_POST['secilenBolgeler'], JSON_UNESCAPED_UNICODE);
    $hataKodu = json_encode($_POST['hataKodlari'], JSON_UNESCAPED_UNICODE);
    $hataAciklama = json_encode($_POST['hataAciklama'], JSON_UNESCAPED_UNICODE);
    $islem = $_POST['islem'];
    $sonuc = $_POST['islemSonuc'];
    $id = $_POST['id'];

    $sql = "UPDATE [BOYAHANE].[dbo].[POLISAJ_A3] SET 
    [KALITE_DURUM_ID] = ?,
    [ISLEM_BOLGE] = ?, 
    [HATA_KODU] = ?, 
    [HATA_ACIKLAMA] = ?, 
    [ISLEM] = ?,
    [SONUC] = ?
    WHERE ID = ?
    ";
    $params = array($kaliteDurumId, $islemBolge, $hataKodu, $hataAciklama, $islem, $sonuc, $id);

    $stmt = sqlsrv_query($conn_uvt, $sql, $params);

    if ($stmt === false) {
        die(print_r(sqlsrv_errors(), true));
    } else {
        echo "Record updated successfully";
    }

    sqlsrv_free_stmt($stmt);
}

sqlsrv_close($conn_uvt);
?>
