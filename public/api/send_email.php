<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
    exit();
}

// Verificar campos requeridos
if (!isset($_POST['email'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Falta el email de destino']);
    exit();
}

$to = $_POST['email'];
$subject = $_POST['subject'] ?? 'Documentos NIKOLS';
$message = $_POST['body'] ?? 'Adjunto encontrará sus documentos.';

// Generar boundary único
$boundary = md5(time());

// Cabeceras principales
$headers = "From: NIKOLS Tienda Online <noreply@nikols.com>\r\n";
$headers .= "Reply-To: noreply@nikols.com\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";

// Cuerpo del mensaje (texto plano)
$body = "--{$boundary}\r\n";
$body .= "Content-Type: text/plain; charset=\"UTF-8\"\r\n";
$body .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
$body .= $message . "\r\n";

// Procesar adjuntos
if (isset($_FILES['attachments'])) {
    // Normalizar array de archivos
    $files = $_FILES['attachments'];
    $fileCount = count($files['name']);

    for ($i = 0; $i < $fileCount; $i++) {
        if ($files['error'][$i] === UPLOAD_ERR_OK) {
            $fileName = $files['name'][$i];
            $fileTmpName = $files['tmp_name'][$i];
            
            $fileContent = file_get_contents($fileTmpName);
            $fileContent = chunk_split(base64_encode($fileContent));

            $body .= "--{$boundary}\r\n";
            $body .= "Content-Type: application/pdf; name=\"{$fileName}\"\r\n";
            $body .= "Content-Disposition: attachment; filename=\"{$fileName}\"\r\n";
            $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
            $body .= $fileContent . "\r\n";
        }
    }
}

$body .= "--{$boundary}--";

// Intentar enviar
// Guardar SIEMPRE en local para depuración y desarrollo
$logDir = __DIR__ . '/../emails';
if (!file_exists($logDir)) {
    mkdir($logDir, 0777, true);
}

$logFile = $logDir . '/email_' . date('Y-m-d_H-i-s') . '_' . md5(time()) . '.eml';
$savedLocally = file_put_contents($logFile, $headers . "\n\n" . $body);

// Intentar enviar (aunque en localhost falle o no llegue)
$mailSent = @mail($to, $subject, $body, $headers);

if ($mailSent) {
    echo json_encode(['success' => true, 'message' => 'Correo enviado (y guardado en public/emails)']);
} else {
    if ($savedLocally) {
        echo json_encode([
            'success' => true, 
            'message' => 'Modo Local: Correo guardado en /public/emails (SMTP no configurado)'
        ]);
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Error al guardar el correo localmente.']);
    }
}
?>
