<?php
$host = "localhost";
$username = "root";
$password = "";

try {
    echo "Conectando a MySQL...\n";
    $conn = new PDO("mysql:host=$host", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "Leyendo database.sql...\n";
    $sql_file = __DIR__ . '/database.sql';
    if (!file_exists($sql_file)) {
        die("Error: No se encuentra database.sql en $sql_file\n");
    }
    
    $sql = file_get_contents($sql_file);
    
    echo "Ejecutando sentencias SQL...\n";
    $conn->exec($sql);
    
    echo "¡Base de datos importada exitosamente!\n";
    
} catch(PDOException $e) {
    echo "Error Fatal: " . $e->getMessage() . "\n";
    exit(1);
}
?>
