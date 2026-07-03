<?php
//bilgehan canias başlangıç
// Enable error reporting for debugging
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Check if okutulanStok parameter is set and not empty
if (!isset($_POST['okutulanStok']) || empty($_POST['okutulanStok'])) {
    echo 'okutulanStok parameter is required';
    exit();
}

// Check if makineKodu parameter is set and not empty
if (!isset($_POST['makineKodu']) || empty($_POST['makineKodu'])) {
    echo 'makineKodu parameter is required';
    exit();
}

if (!isset($_POST['plant']) || empty($_POST['plant'])) {
  echo 'plant parameter is required';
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

$plant = basename($_POST['plant']);
$okutulanStok = $_POST['okutulanStok'];
$makineKodu = $_POST['makineKodu'];

// Perform your SQL query here
$query = "SELECT O.COMPANY, O.PLANT, O.POTYPE, O.PRDORDER, O.MATERIAL, IT.COMPONENT, C.CMATERIAL, MC.BOMCODE, MC.FOTONO, MC.PRINTTAG, O.STEXT, OP.OPERATION, OP.CONFIRMATION, OP.STDTEXTKEY, OP.STEXT AS OPRSTEXT,(
                SELECT MAX(CONFIRMPOS)
                FROM IASPRDCONF
                WHERE CLIENT = OP.CLIENT 
                    AND COMPANY = OP.COMPANY 
                    AND PLANT = OP.PLANT 
                    AND CONFIRMATION = OP.CONFIRMATION) AS LASTCONFIRMPOS, CAST(OP.TARGETOUT AS FLOAT) AS TARGETOUT, OP.OUTPUT, CAST((OP.TARGETOUT - OP.OUTPUT) AS FLOAT) AS REMAINING, OP.REWORK, O.QUNIT, OP.ISLAST, OP.WORKCENTER, WC.RESPONSIBLE, O.OPENDATE, O.PLANSTART, O.PLANEND, O.WAREHOUSE, O.STOCKPLACE, MC.BOXNAME, OP.SETUP, OP.STUNIT, OP.MACHINE,(OP.MACHINE / OP.TARGETOUT) AS CYCLETIME, OP.MTUNIT, OP.LABOUR, OP.LTUNIT,(
                SELECT COUNT(*)
                FROM IASPRDRST ST 
                    LEFT JOIN IASWCMACHSLOT SL ON SL.CLIENT = ST.CLIENT 
                    AND SL.COMPANY = ST.COMPANY 
                    AND SL.PLANT = ST.PLANT 
                    AND SL.WORKCENTER = ST.TOOLNUM 
                    AND SL.VALIDFROM <= CAST(GETDATE() AS DATE) 
                    AND SL.VALIDUNTIL >= CAST(GETDATE() AS DATE)
                WHERE ST.CLIENT = OP.CLIENT 
                    AND ST.COMPANY = OP.COMPANY 
                    AND ST.PLANT = OP.PLANT 
                    AND ST.CONFIRMATION = OP.CONFIRMATION
                    AND SL.STATUS = 1) AS SLOTNUM, (SELECT COUNT(*) FROM IASMATQCP WHERE CLIENT = OP.CLIENT AND COMPANY = OP.COMPANY AND PLANT = OP.PLANT AND MATERIAL = OP.MATERIAL  AND QCPNUMBER = '0000000000000001') AS ISQUALITY
        ,ISNULL((
    SELECT MAX(CAST(INBOXQTY AS FLOAT)) 
    FROM AGTBOXCONFITEM 
    WHERE CLIENT = O.CLIENT 
      AND COMPANY = O.COMPANY 
      AND PLANT = O.PLANT 
      AND BOXMATERIAL = O.MATERIAL 
      AND (CUSTOMER = O.CUSTOMER OR CUSTOMER = '*')
), 1) AS QTYINBOX

        FROM IASPRDORDER O 
            LEFT JOIN IASPRDOPR OP ON O.CLIENT = OP.CLIENT 
            AND O.COMPANY = OP.COMPANY 
            AND O.PLANT = OP.PLANT 
            AND O.POTYPE = OP.POTYPE 
            AND O.PRDORDER = OP.PRDORDER 
            LEFT JOIN AGTMATCLASS MC ON MC.CLIENT = O.CLIENT 
            AND MC.COMPANY = O.COMPANY 
            AND MC.MATERIAL = O.MATERIAL 
            LEFT JOIN IASWORKCENT WC ON WC.CLIENT = OP.CLIENT 
            AND WC.COMPANY = OP.COMPANY 
            AND WC.PLANT = OP.PLANT 
            AND WC.WORKCENTER = OP.WORKCENTER 
            LEFT JOIN IASMATCUSTOMERS C ON C.CLIENT = O.CLIENT 
            AND C.COMPANY = O.COMPANY 
            AND C.MATERIAL = O.MATERIAL 
            AND C.VOPTIONS = O.VOPTIONS 
            AND C.CUSTOMER = O.CUSTOMER 
            AND C.VALIDFROM <= CAST(GETDATE() AS DATE) 
            AND C.VALIDUNTIL >= CAST(GETDATE() AS DATE)
			LEFT JOIN IASBOMITEM IT ON IT.MATERIAL = O.MATERIAL
        WHERE O.CLIENT = '00' 
            AND O.COMPANY = '01'
            AND O.PLANT = ?
            AND(WC.WORKCENTER LIKE ?
                OR WC.PREDECESSOR LIKE ?) 
            AND O.ISDELETE = 0 
            AND O.STATUS6 = 0 
            AND O.STATUS2 = 1 
            AND OP.STATUS3 = 0
            AND CAST((OP.TARGETOUT - OP.OUTPUT) AS FLOAT) >= ISNULL((
                SELECT MAX(CAST(INBOXQTY AS FLOAT)) 
                FROM AGTBOXCONFITEM 
                WHERE CLIENT = O.CLIENT 
                AND COMPANY = O.COMPANY 
                AND PLANT = O.PLANT 
                AND BOXMATERIAL = O.MATERIAL 
                AND (CUSTOMER = O.CUSTOMER OR CUSTOMER = '*')
            ), 1)
			AND IT.COMPONENT = ?
        ORDER BY O.COMPANY, O.PLANT, O.POTYPE, O.PRDORDER, OP.OPERATION;";

$params = array($plant, $makineKodu, $makineKodu, $okutulanStok);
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
    $mlzAdi = iconv('ISO-8859-9', 'UTF-8', $row['STEXT']);
    $stokNo = iconv('ISO-8859-9', 'UTF-8', $row['MATERIAL']);
    $isemriNo = iconv('ISO-8859-9', 'UTF-8', $row['PRDORDER']);
    $onayNo = iconv('ISO-8859-9', 'UTF-8', $row['CONFIRMATION']);
    $kaliteKontrolVarMi = iconv('ISO-8859-9', 'UTF-8', $row['ISQUALITY']);
    $isemriBaslangic = $row['PLANSTART']->format('Y-m-d H:i:s');
    $isemriBitis = $row['PLANEND']->format('Y-m-d H:i:s');
    $openDate = $row['OPENDATE']->format('Y-m-d H:i:s');
    $qtyinbox = iconv('ISO-8859-9', 'UTF-8', $row['QTYINBOX']);
    $isemriHedef = iconv('ISO-8859-9', 'UTF-8', $row['TARGETOUT']);
    $isemriKalan = iconv('ISO-8859-9', 'UTF-8', $row['REMAINING']);
    $output .= 'ISEMRI_NO: ' . $isemriNo . ', STOKNO: ' . $stokNo . ', MLZ_ADI: ' . $mlzAdi . ', ONAY_NO: ' . $onayNo . ', PLANSTART: ' . $isemriBaslangic . ', PLANEND: ' . $isemriBitis . ', ISQUALITY: ' . $kaliteKontrolVarMi . ', OPENDATE: ' . $openDate . ', QTYINBOX: ' . $qtyinbox . ', TARGETOUT: ' . $isemriHedef . ', REMAINING: ' . $isemriKalan . "\n";
}

// Free the statement and close the connection
sqlsrv_free_stmt($result);
sqlsrv_close($conn_ees);

// Return the accumulated output
echo $output;
exit(); // Ensure no further output after this point
//bilgehan canias bitiş
?>
