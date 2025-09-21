import readline from "readline-sync";
import { tampilkanMenu } from "./tampilkan-menu.js";
import { tambahKeKeranjang } from "./tambah-keranjang.js";
import { printStruk } from "./print-struck.js";

export const menu = [
  { nama: "nasi goreng", harga: 15000 },
  { nama: "nasi uduk", harga: 7000 },
  { nama: "nasi kuning", harga: 8000 },
  { nama: "nasi liwet", harga: 10000 },
];

export let keranjang = [];

function main() {
  console.log("Selamat Datang di Mini Kasir CLI");
  console.log("pembelian diatas 100.000 rupiah dapat diskon 10%");

  while (true) {
    tampilkanMenu();
    const input = readline.question("Masukan nomor Menu (0 untuk selesai) : ");
    const pilihan = parseInt(input, 10);

    if (isNaN(pilihan)) {
      console.log("Input bukan angka, coba lagi");
      continue;
    }

    if (pilihan === 0) break;

    const idx = pilihan - 1;
    if (idx < 0 || idx >= menu.length) {
      console.log("pilihan tidak valid, coba lagi");
      continue;
    }

    const jumlahInput = readline.question("jumlah : ");
    const jumlah = parseInt(jumlahInput, 10);
    if (isNaN(jumlah) || jumlah <= 0) {
      console.log("jumlah tidak valid, kembali ke menu");
      continue;
    }

    tambahKeKeranjang(idx, jumlah);
  }

  if (keranjang.length === 0) {
    console.log("keranjang kosong, terimakasih");
    return;
  }

  printStruk();
}

main();
