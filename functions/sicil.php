<?php
// bilgehan canias başlangıç
// Enable error reporting for debugging
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Check if sicil parameter is set and not empty
if (!isset($_POST['sicil']) || empty($_POST['sicil'])) {
    echo 'sicil parameter is required';
    exit();
}

// Check if tezgah parameter is set and not empty
if (!isset($_POST['tezgah']) || empty($_POST['tezgah'])) {
    echo 'tezgah parameter is required';
    exit();
}


// Construct the path to the connection file
$connectionFile = "filepath";

// Check if the connection file exists
if (!file_exists($connectionFile)) {
    echo 'Connection file does not exist';
    exit();
}

// Include the connection file
include($connectionFile);

// Set Content-Type to text/plain with UTF-8 encoding for plain text response
header('Content-Type: text/plain; charset=UTF-8');

// Sanitize sicil input
$sicil = $_POST['sicil'];
$tezgah = $_POST['tezgah'];

// Perform your SQL query here
$query = "SELECT P.PERSID AS SICIL, P.DISPLAY AS ADI_SOYADI, 'N1' AS VAR_KODU, 'E' AS DIR_END, R.RESPONSIBLE AS BARKOD_NO, CAST(0 AS bit)  AS BTY_ISCI, '400' AS MMRK FROM IASWORKCRESP  AS W JOIN IASROU008X AS R ON R.RESPONSIBLE  = W.RESPONSIBLE LEFT JOIN IASROU008 AS RU ON RU.CLIENT = '00' AND RU.COMPANY = '01' AND RU.RESPONSIBLE = R.RESPONSIBLE LEFT JOIN IASHCMPER AS P ON P.CLIENT = RU.CLIENT AND P.CONTACTNUM = RU.PERSID WHERE R.LANGU = 'T' AND W.WORKCENTER LIKE ? AND ( R.RESPONSIBLE = ? OR P.PERSID = ?);";
$params = array($tezgah, $sicil, $sicil);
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
    $sicil = iconv('ISO-8859-9', 'UTF-8', $row['SICIL']);
    $adi_soyadi = iconv('ISO-8859-9', 'UTF-8', $row['ADI_SOYADI']);
    $output .= 'SICIL: ' . $sicil . ', ADI_SOYADI: ' . $adi_soyadi . "\n";
}

// Free the statement and close the connection
sqlsrv_free_stmt($result);
sqlsrv_close($conn_ees);

// Return the accumulated output
echo $output;
exit(); // Ensure no further output after this point
// bilgehan canias bitiş
?>
