<?php

// Include the database connection file
include('filepath');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the barkod from the POST request
    $barkod = $_POST['barkod'];

    // Prepare the SQL query
    $sql = "SELECT COUNT(*) as count FROM POLISAJ_A3 WHERE OKUTULAN_BARKOD = ?";
    $params = array($barkod);

    // Execute the query
    $stmt = sqlsrv_query($conn_uvt, $sql, $params);

    if ($stmt === false) {
        echo json_encode(array('error' => 'Query execution failed.'));
        die(print_r(sqlsrv_errors(), true));
    }

    // Fetch the result
    $row = sqlsrv_fetch_array($stmt, SQLSRV_FETCH_ASSOC);

    // Check if the row exists
    if ($row['count'] > 0) {
        echo json_encode(array('exists' => true));
    } else {
        echo json_encode(array('exists' => false));
    }

    // Free statement and close connection
    sqlsrv_free_stmt($stmt);
    sqlsrv_close($conn_uvt);
}

?>