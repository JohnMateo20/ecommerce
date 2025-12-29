# Configurador de SMTP para XAMPP con Gmail
# Este script configura php.ini y sendmail.ini para enviar correos con Gmail

Write-Host "=== Configurador de SMTP para XAMPP ===" -ForegroundColor Cyan
Write-Host ""

# Solicitar correo de Gmail
$gmailUser = Read-Host "Ingresa tu correo de Gmail (ejemplo: tucorreo@gmail.com)"

# Solicitar contraseña de aplicación
Write-Host ""
Write-Host "Ingresa la contraseña de aplicación de Gmail (16 caracteres sin espacios)" -ForegroundColor Yellow
Write-Host "Obtenla desde: https://myaccount.google.com/apppasswords" -ForegroundColor Gray
$gmailPassword = Read-Host "Contraseña de aplicación" -AsSecureString
$gmailPasswordPlain = [Runtime.InteropServices.Marshal]::PtrToStringAuto(
    [Runtime.InteropServices.Marshal]::SecureStringToBSTR($gmailPassword)
)

Write-Host ""
Write-Host "Configurando archivos..." -ForegroundColor Green

# Backup de archivos originales
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
Copy-Item "C:\xampp\php\php.ini" "C:\xampp\php\php.ini.backup_$timestamp"
Copy-Item "C:\xampp\sendmail\sendmail.ini" "C:\xampp\sendmail\sendmail.ini.backup_$timestamp"

Write-Host "✓ Backups creados en:" -ForegroundColor Green
Write-Host "  - C:\xampp\php\php.ini.backup_$timestamp"
Write-Host "  - C:\xampp\sendmail\sendmail.ini.backup_$timestamp"

# Leer php.ini
$phpIniContent = Get-Content "C:\xampp\php\php.ini" -Raw

# Configurar sendmail_path en php.ini
$phpIniContent = $phpIniContent -replace '(?m)^;?\s*sendmail_path\s*=.*$', 'sendmail_path = "C:\xampp\sendmail\sendmail.exe -t"'

# Guardar php.ini
Set-Content "C:\xampp\php\php.ini" -Value $phpIniContent -NoNewline

Write-Host "✓ php.ini configurado" -ForegroundColor Green

# Configurar sendmail.ini
$sendmailConfig = @"
[sendmail]

smtp_server=smtp.gmail.com
smtp_port=587
error_logfile=error.log
debug_logfile=debug.log
auth_username=$gmailUser
auth_password=$gmailPasswordPlain
force_sender=$gmailUser
"@

Set-Content "C:\xampp\sendmail\sendmail.ini" -Value $sendmailConfig

Write-Host "✓ sendmail.ini configurado" -ForegroundColor Green
Write-Host ""
Write-Host "=== Configuración completada ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "IMPORTANTE: Debes reiniciar Apache para que los cambios surtan efecto." -ForegroundColor Yellow
Write-Host ""
Write-Host "Opciones:" -ForegroundColor White
Write-Host "1. Abre el Panel de Control de XAMPP" -ForegroundColor Gray
Write-Host "2. Detén Apache (botón 'Stop')" -ForegroundColor Gray
Write-Host "3. Inicia Apache nuevamente (botón 'Start')" -ForegroundColor Gray
Write-Host ""
Write-Host "Presiona cualquier tecla para salir..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
