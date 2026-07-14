<?php
// Script otomatis untuk ekstrak tms-web.zip dan memperbaiki hak akses (permissions)
$zipFile = 'tms-web.zip';
$extractPath = './';

if (!file_exists($zipFile)) {
    die("File $zipFile tidak ditemukan. Silakan upload tms-web.zip terlebih dahulu.");
}

$zip = new ZipArchive;
if ($zip->open($zipFile) === TRUE) {
    // 1. Ekstrak file
    $zip->extractTo($extractPath);
    $zip->close();
    echo "✅ File $zipFile berhasil diekstrak.<br>";

    // 2. Perbaiki permissions secara rekursif (Otomatis menggantikan command Terminal)
    $iterator = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($extractPath));
    foreach ($iterator as $item) {
        // Abaikan file script ini sendiri dan file zip agar tidak error
        if ($item->getFilename() == 'deploy.php' || $item->getFilename() == $zipFile || $item->getFilename() == '.' || $item->getFilename() == '..') {
            continue;
        }

        if ($item->isDir()) {
            chmod($item->getRealPath(), 0755);
        } else {
            chmod($item->getRealPath(), 0644);
        }
    }
    
    // Perbaiki permission folder root-nya juga
    chmod($extractPath . '_next', 0755);

    echo "✅ Hak akses (Permissions) berhasil diperbaiki secara otomatis!<br>";
    echo "<b>Aplikasi siap digunakan.</b>";

} else {
    echo "❌ Gagal mengekstrak $zipFile.";
}
?>
