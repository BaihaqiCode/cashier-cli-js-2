import {formatRupiah} from "./format-rupiah.js";
import {menu} from "./app.js"

export function tampilkanMenu() {
  console.log(" \n=== Daftar Menu === ");
  for (let i = 0; i < menu.length; i++) {
    console.log(
      `${i + 1}. ${menu[i].nama} - Rp.${formatRupiah(menu[i].harga)}`
    );
  }
}