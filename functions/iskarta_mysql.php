<?php
include 'filepath';

// Check if data is received via POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the data from the POST request
    $mysqlSicilNo = $_POST['mysqlSicilNo']; // Adjust the variable names as needed
    $mysqlFKK = $_POST['mysqlFKK'];
    $mysqlTezgah = $_POST['mysqlTezgah']; // Adjust the variable names as needed
    $mysqlIsemriNo = $_POST['mysqlIsemriNo']; // Adjust the variable names as needed
    $mysqlStatus = $_POST['mysqlStatus'];
    $mysqlUretimTarihi = $_POST['mysqlUretimTarihi'];
    $mysqlSebepKodu = $_POST['mysqlSebepKodu'];

    // Prepare an SQL statement to prevent SQL injection
    $stmt = $conn->prepare("INSERT INTO iskarta (ISEMRI_NO, SICIL, TARIH, MAK_KOD, SEBEP_KODU, st, FKK ) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssss", $mysqlIsemriNo, $mysqlSicilNo, $mysqlUretimTarihi, $mysqlTezgah, $mysqlSebepKodu, $mysqlStatus, $mysqlFKK); // Adjust the parameter types and variables as needed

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
