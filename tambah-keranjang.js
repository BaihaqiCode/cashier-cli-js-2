import {menu} from "./app.js"
import { keranjang } from "./app.js";

export function tambahKeKeranjang(index, jumlah) {
  const item = menu[index];
  keranjang.push({ nama: item.nama, harga: item.harga, jumlah: jumlah });
  console.log(`${item.nama} x ${jumlah} telah ditambahkan ke keranjang.`);
}
