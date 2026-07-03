<?php
header('Content-Type: text/html; charset=utf-8');

include('filepath'); 
// NOT: sqlsrv bağlantınızı oluştururken şuna benzer olmalı:
// $conn_uvt = sqlsrv_connect($serverName, ["Database"=>$db, "UID"=>$user, "PWD"=>$pass, "CharacterSet"=>"UTF-8"]);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Parametreleri al ve doğrula
    $onayNo   = isset($_POST['onayNo']) ? trim($_POST['onayNo']) : null;
    $qtyinbox = isset($_POST['qtyinbox']) ? intval($_POST['qtyinbox']) : 0;

    if ($onayNo === null || $onayNo === '' || $qtyinbox <= 0) {
        http_response_code(400);
        echo "Geçersiz parametreler.";
        exit;
    }

    // TOP/FETCH için parametre değişkeni kullanmak adına DECLARE ile bağlayalım
    $sql = "
DECLARE @limit INT = ?;

;WITH cte AS (
    SELECT TOP (@limit) X.ID
    FROM [BOYAHANE].[dbo].[POLISAJ_A3] AS X
    WHERE X.CONFIRMATION = ?
      AND X.ERP_STATUS = 0
      AND (X.BATCHNUM IS NULL OR LTRIM(RTRIM(X.BATCHNUM)) = '')
      AND (((X.KONTROL_ISLEMI_VAR = 1 AND X.KALITE_DURUM_ID IN (1,3)) OR (X.KALITE_DURUM_ID = 0 AND SONUC = 'ISKARTA')) OR X.KONTROL_ISLEMI_VAR = 0)
    ORDER BY X.GUNCELLENME_TARIHI DESC, X.ID DESC
)
UPDATE P
SET P.YARIM_KASA = 1
FROM [BOYAHANE].[dbo].[POLISAJ_A3] AS P
JOIN cte ON cte.ID = P.ID;
";

    $params = [$qtyinbox, $onayNo];

    $stmt = sqlsrv_query($conn_uvt, $sql, $params);
    if ($stmt === false) {
        http_response_code(500);
        // Hata detayı (geliştirme ortamında faydalı, prod'da logla)
        die(print_r(sqlsrv_errors(), true));
    } else {
        echo "Güncelleme başarılı.";
    }

    if ($stmt) { sqlsrv_free_stmt($stmt); }
}

if ($conn_uvt) { sqlsrv_close($conn_uvt); }
