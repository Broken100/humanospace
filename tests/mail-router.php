<?php
namespace Humanospace;

// Local test transport. The development server never calls the real mailer.
function mail($to, $subject, $body, $headers) {
    $body = quoted_printable_decode($body);
    if ($to !== 'soporte@humanospace.com' || str_contains($body, 'FORZAR_ERROR')) return false;
    file_put_contents(sys_get_temp_dir().'/sent.json', json_encode(compact('to','subject','body','headers')));
    return true;
}
if (parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) !== '/contacto.php') return false;
if (($_SERVER['HTTP_ORIGIN'] ?? '') === 'http://127.0.0.1:18761') $_SERVER['HTTP_ORIGIN']='https://humanospace.com';
require __DIR__.'/../site/contacto.php';
