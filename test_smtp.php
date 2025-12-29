<?php
/**
 * Script de Prueba de Envío de Correos - NIKOLS
 */

$destinatario = "bigranda@est.istg.edu.ec";
$asunto = "Prueba SMTP - NIKOLS Tienda Online";
$mensaje = "¡Hola!\n\nEste es un correo de prueba desde la aplicación de facturas de NIKOLS.\n\nSi recibes este correo, significa que la configuración SMTP está funcionando correctamente.\n\n---\nNIKOLS Tienda Online\nFundación NIKOLS";

$headers = "From: NIKOLS Tienda Online <noreply@nikols.com>\r\n";
$headers .= "Reply-To: bigranda@est.istg.edu.ec\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

echo "<!DOCTYPE html>
<html lang='es'>
<head>
    <meta charset='UTF-8'>
    <title>Prueba SMTP - NIKOLS</title>
    <style>
        body { font-family: Arial; max-width: 600px; margin: 50px auto; padding: 20px; background: #f5f5f5; }
        .container { background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        .success { color: #28a745; padding: 15px; background: #d4edda; border-radius: 5px; margin: 20px 0; }
        .error { color: #dc3545; padding: 15px; background: #f8d7da; border-radius: 5px; margin: 20px 0; }
    </style>
</head>
<body>
    <div class='container'>
        <h1>🧪 Prueba SMTP - NIKOLS</h1>
        <p><strong>Destinatario:</strong> $destinatario</p>";

if(mail($destinatario, $asunto, $mensaje, $headers)) {
    echo "<div class='success'><h2>✅ ¡Correo enviado!</h2><p>Revisa tu bandeja de entrada.</p></div>";
} else {
    echo "<div class='error'><h2>❌ Error al enviar</h2><p>Verifica los logs en C:\\xampp\\sendmail\\error.log</p></div>";
}

echo "</div></body></html>";
?>
