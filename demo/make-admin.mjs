// admin.html ni index.html dan yasaydi (bitta kod — ikki fayl). Ishga tushirish: node demo/make-admin.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
let html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const marker = '<script>\n\'use strict\';';
if (!html.includes(marker)) throw new Error('index.html ichida asosiy skript topilmadi');
html = html
  .replace('<title>Online do\'kon</title>', '<title>Online do\'kon — Admin panel</title>')
  .replace(marker, '<script>window.ADMIN_MODE = true;</script>\n' + marker);
if (!html.includes('location.hash') || !html.includes('window.ADMIN_MODE = true')) throw new Error('admin.html yasashda xato');
// Birinchi ochilishda admin panelga yo'naltirish
html = html.replace('<script>window.ADMIN_MODE = true;</script>', '<script>window.ADMIN_MODE = true; if (!location.hash) location.hash = \'#/admin\';</script>');
fs.writeFileSync(path.join(dir, 'admin.html'), html);
console.log('admin.html yaratildi');
