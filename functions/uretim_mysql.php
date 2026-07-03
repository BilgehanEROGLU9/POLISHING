<?php
include 'filepath';

// Check if data is received via POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the data from the POST request
    $mysqlSicilNo = $_POST['mysqlSicilNo']; // Adjust the variable names as needed
    $mysqlMiktar = $_POST['mysqlMiktar'];
    $mysqlTezgah = $_POST['mysqlTezgah']; // Adjust the variable names as needed
    $mysqlCevrimSuresi = $_POST['mysqlCevrimSuresi'];
    $mysqlIsemriNo = $_POST['mysqlIsemriNo']; // Adjust the variable names as needed
    $mysqlStatus = $_POST['mysqlStatus'];
    $mysqlStokNo = $_POST['mysqlStokNo']; // Adjust the variable names as needed
    $mysqlVardiya = $_POST['mysqlVardiya'];
    $mysqlUretimTarihi = $_POST['mysqlUretimTarihi'];

    // Prepare an SQL statement to prevent SQL injection
    $stmt = $conn->prepare("INSERT INTO uretim_kayitlari (uretim_saat, SICIL, MIKTAR, TEZGAH, CEVRIM_SURESI, ISEMRI_NO, status, STOKNO, VARDIYA ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssssss", $mysqlUretimTarihi, $mysqlSicilNo, $mysqlMiktar, $mysqlTezgah, $mysqlCevrimSuresi, $mysqlIsemriNo, $mysqlStatus, $mysqlStokNo, $mysqlVardiya); // Adjust the parameter types and variables as needed

    // Execute the statement and check for success
    if ($stmt->execute()) {
        echo "Data inserted successfully";
    } else {
        echo "Error: " . $stmt->error;
    }

    // Close the statement and connection
    $stmt->close();
    $conn->close();
} else {
    echo "Invalid request method";
}
?>
