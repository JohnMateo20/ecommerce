<?php
include_once '../cors.php';
include_once '../config/database.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if(
    !empty($data->username) &&
    !empty($data->email) &&
    !empty($data->password) &&
    !empty($data->firstName) &&
    !empty($data->lastName)
){
    // Verificar si usuario o email ya existen
    $check_query = "SELECT id FROM users WHERE username = :username OR email = :email LIMIT 1";
    $check_stmt = $db->prepare($check_query);
    $check_stmt->bindParam(':username', $data->username);
    $check_stmt->bindParam(':email', $data->email);
    $check_stmt->execute();

    if($check_stmt->rowCount() > 0){
        echo json_encode(array("success" => false, "error" => "El usuario o correo ya existe."));
    } else {
        $query = "INSERT INTO users SET username=:username, email=:email, password=:password, first_name=:first_name, last_name=:last_name, phone=:phone, created_at=:created_at";
        $stmt = $db->prepare($query);

        $data->username = htmlspecialchars(strip_tags($data->username));
        $data->email = htmlspecialchars(strip_tags($data->email));
        $data->firstName = htmlspecialchars(strip_tags($data->firstName));
        $data->lastName = htmlspecialchars(strip_tags($data->lastName));
        $data->phone = !empty($data->phone) ? htmlspecialchars(strip_tags($data->phone)) : null;
        
        $password_hash = password_hash($data->password, PASSWORD_BCRYPT);
        $created_at = date('Y-m-d H:i:s');

        $stmt->bindParam(":username", $data->username);
        $stmt->bindParam(":email", $data->email);
        $stmt->bindParam(":password", $password_hash);
        $stmt->bindParam(":first_name", $data->firstName);
        $stmt->bindParam(":last_name", $data->lastName);
        $stmt->bindParam(":phone", $data->phone);
        $stmt->bindParam(":created_at", $created_at);

        if($stmt->execute()){
            // Obtener el usuario creado para retornarlo
            $user_id = $db->lastInsertId();
            $user_data = array(
                "id" => $user_id,
                "username" => $data->username,
                "email" => $data->email,
                "firstName" => $data->firstName,
                "lastName" => $data->lastName,
                "phone" => $data->phone,
                "createdAt" => $created_at
            );
            
            echo json_encode(array("success" => true, "message" => "Usuario creado.", "user" => $user_data));
        } else {
            echo json_encode(array("success" => false, "error" => "No se pudo crear el usuario."));
        }
    }
} else {
    echo json_encode(array("success" => false, "error" => "Datos incompletos."));
}
?>
