<?php
// bilgehan canias başlangıç
// Enable error reporting for debugging
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

if (!isset($_POST['plant']) || empty($_POST['plant'])) {
  echo 'plant parameter is required';
  exit();
}

// Sanitize the plant parameter to prevent directory traversal
$plant = basename($_POST['plant']);
// Include your MSSQL connection configuration
include("filepath");

// Set Content-Type to text/plain with UTF-8 encoding for plain text response
header('Content-Type: text/plain; charset=UTF-8');

// Perform your SQL query here
$query = "SELECT FAILURECODE AS DURUS_KODU, STEXT AS ACIKLAMA FROM IASPRD005X WHERE LANGU = 'T' AND LTEXT != '' AND PLANT = ?";

$params = array($plant);
$result = sqlsrv_query($conn_ees, $query, $params);

if ($result === false) {
    echo 'Query execution failed: ' . print_r(sqlsrv_errors(), true);
    exit();
}

// Initialize an empty string to accumulate the output
$output = '';

// Fetch the data from the result resource
while ($row = sqlsrv_fetch_array($result, SQLSRV_FETCH_ASSOC)) {
    // Convert each field to UTF-8 encoding if necessary
    $durus_kodu = iconv('ISO-8859-9', 'UTF-8', $row['DURUS_KODU']);
    $aciklama = iconv('ISO-8859-9', 'UTF-8', $row['ACIKLAMA']);
    $output .= 'DURUS_KODU: ' . $durus_kodu . ', ACIKLAMA: ' . $aciklama . "\n";
}

// Free the statement and close the connection
sqlsrv_free_stmt($result);
sqlsrv_close($conn_ees);

// Return the accumulated output
echo $output;
exit(); // Ensure no further output after this point
// bilgehan canias bitiş
?>
