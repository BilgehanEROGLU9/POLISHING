<?php

// Include the database connection file
include('filepath');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the barkod from the POST request
    $barkod = $_POST['barkod'];

    // Prepare the SQL query
    $sql = "SELECT TOP (1) P.[ID]
                ,[TEZGAH]
                ,[OKUTULAN_BARKOD]
                ,[YAZILAN_BARKOD]
                ,[STOK_NO]
                ,[ISEMRI_NO]
                ,[SICIL_NO]
                ,[SICIL_ADI_SOYADI]
                ,[SKID_NO]
                ,[ISLEM]
                ,[ISLEM_BOLGE]
                ,[HATA_KODU]
                ,[HATA_ACIKLAMA]
                ,[KAYIT_TARIHI]
                ,[ERP_STATUS]
                ,[SONUC]
                ,[ISLEM_BASLANGIC]
                ,[ISLEM_BITIS]
                ,[ISLEM_SURESI]
                ,[KALITE_ISLEM_BASLANGIC]
                ,[KALITE_ISLEM_BITIS]
                ,[VARDIYA]
                ,[RECETE]
                ,P.[KALITE_DURUM_ID]
                ,K.[KALITE_DURUM]
                ,[KALITE_SICIL_NO]
                ,[KALITE_SICIL_ADI_SOYADI]
            FROM [BOYAHANE].[dbo].[POLISAJ_A3] AS P LEFT JOIN [BOYAHANE].[dbo].[POLISAJ_KALITE_DURUM] AS K ON P.KALITE_DURUM_ID = K.ID
            WHERE OKUTULAN_BARKOD = ?
            ORDER BY P.ID DESC";
    
    // Prepare and execute the query
    $params = array($barkod);
    $stmt = sqlsrv_query($conn_uvt, $sql, $params);

    // Check for errors in the query execution
    if ($stmt === false) {
        die(print_r(sqlsrv_errors(), true));
    }

    // Fetch the result
    $result = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);

    // Check if any data was returned
    if ($result) {
        // Return the result as a JSON response
        echo json_encode($result);
    } else {
        echo json_encode(['error' => 'No data found']);
    }

    // Free the statement and close the connection
    sqlsrv_free_stmt($stmt);
    sqlsrv_close($conn_uvt);
}
?>
