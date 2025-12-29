<?php
class Database {
    private $host = "localhost";
    private $db_name = "ecommerce_db";
    private $username = "root";
    private $password = "";
    public $conn;

    public function getConnection() {
        $this->conn = null;

        try {
            $this->conn = new PDO("mysql:host=" . $this->host . ";dbname=" . $this->db_name, $this->username, $this->password);
            $this->conn->exec("set names utf8");
        } catch(PDOException $exception) {
            // Devolver error en formato JSON para que el frontend lo pueda leer
            header("Content-Type: application/json");
            echo json_encode(array("success" => false, "error" => "Error de conexión a BD: " . $exception->getMessage()));
            exit();
        }

        return $this->conn;
    }
}
?>
