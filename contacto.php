<?php
declare(strict_types=1);
namespace Humanospace;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
ini_set('display_errors', '0');

function finish(int $status): never {
    http_response_code($status);
    echo json_encode(['ok' => $status === 200]);
    exit;
}

function field(mixed $value, int $limit = 160, bool $multiline = false): string {
    if (!is_string($value) || strlen($value) > $limit ||
        preg_match($multiline ? '/[\x00-\x08\x0B\x0C\x0E-\x1F]/' : '/[\x00-\x1F]/', $value)) {
        finish(422);
    }
    return trim($value);
}

// Keep only short-lived counters outside the public directory.
function reserveSend(): void {
    $path = sys_get_temp_dir().'/hs-mail-'.hash('sha256', __DIR__);
    $file = fopen($path, 'c+');
    if (!$file || !flock($file, LOCK_EX)) finish(503);
    $recent = json_decode(stream_get_contents($file), true) ?: [];
    $now = time();
    $client = hash('sha256', __DIR__.$_SERVER['REMOTE_ADDR']);
    $recent = array_values(array_filter($recent, fn($item) => $item[0] > $now - 600));
    if (count($recent) >= 60 || count(array_filter($recent, fn($r) => $r[1] === $client)) >= 5) {
        finish(429);
    }
    $recent[] = [$now, $client];
    $json = json_encode($recent);
    if (!rewind($file) || !ftruncate($file, 0) || fwrite($file, $json) !== strlen($json)) finish(503);
    fclose($file);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    finish(405);
}
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', ['https://humanospace.com', 'https://www.humanospace.com'], true)) finish(403);
if (trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]) !== 'application/json') finish(415);
$raw = file_get_contents('php://input', false, null, 0, 16385);
if (strlen($raw) > 16384) finish(413);
$data = json_decode($raw, true, 4);
if (!is_array($data) || ($data['web'] ?? '') !== '') finish(422);
$name = field($data['nombre'] ?? '');
$contact = field($data['contacto'] ?? '', 254);
$message = field($data['mensaje'] ?? '', 5000, true);
$services = $data['servicios'] ?? [];
$email = filter_var($contact, FILTER_VALIDATE_EMAIL);
if (!$name || !$message || (!$email && !preg_match('/^\+?[0-9 ().-]{7,30}$/D', $contact)) ||
    (!$email && strlen(preg_replace('/\D/', '', $contact)) < 7) ||
    !is_array($services) || !array_is_list($services) || !$services || count($services) > 12) finish(422);
$services = array_map(fn($v) => field($v, 100), $services);
if (in_array('', $services, true)) finish(422);

$lines = ["Nombre: $name", "Contacto: $contact", 'Servicios: '.implode(', ', $services)];
foreach (['empresa'=>'Empresa', 'telefono'=>'Teléfono', 'tienda'=>'Tienda', 'visitas'=>'Visitas mensuales',
          'presupuesto'=>'Presupuesto', 'referencia'=>'Cómo nos conoció'] as $key => $label) {
    $value = field($data[$key] ?? '', 500);
    if ($value !== '') $lines[] = "$label: $value";
}
$body = implode("\n", $lines)."\n\n".$message;
$headers = [
    'From' => 'Humanospace <soporte@humanospace.com>',
    'MIME-Version' => '1.0',
    'Content-Type' => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => 'quoted-printable',
];
if ($email) $headers['Reply-To'] = $email;
reserveSend();
try {
    $accepted = mail('soporte@humanospace.com', 'Nueva consulta web | Humanospace', quoted_printable_encode($body), $headers);
    finish($accepted ? 200 : 503);
} catch (\Throwable $e) {
    finish(503);
}
