<?php
include_once '../cors.php';
include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if(!empty($data->usernameOrEmail) && !empty($data->password)){
    $query = "SELECT id, username, email, password, first_name, last_name, phone, avatar, created_at FROM users WHERE username = :usernameOrEmail OR email = :usernameOrEmail LIMIT 1";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':usernameOrEmail', $data->usernameOrEmail);
    $stmt->execute();

    if($stmt->rowCount() > 0){
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        $password_hash = $row['password'];

        if(password_verify($data->password, $password_hash)){
            $user_data = array(
                "id" => $row['id'],
                "username" => $row['username'],
                "email" => $row['email'],
                "firstName" => $row['first_name'],
                "lastName" => $row['last_name'],
                "phone" => $row['phone'],
                "avatar" => $row['avatar'],
                "createdAt" => $row['created_at']
            );

            // Token simple (en producción usar JWT)
            $token = base64_encode($row['username'] . ':' . time());

            echo json_encode(array(
                "success" => true,
                "message" => "Login exitoso.",
                "user" => $user_data,
                "token" => $token
            ));
        } else {
            echo json_encode(array("success" => false, "error" => "Contraseña incorrecta."));
        }
    } else {
        echo json_encode(array("success" => false, "error" => "Usuario no encontrado."));
    }
} else {
    echo json_encode(array("success" => false, "error" => "Datos incompletos."));
}
?>
