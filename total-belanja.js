import { keranjang } from "./app.js";
export function totalBelanja() {
  let total = 0;
  for (let i = 0; i < keranjang.length; i++) {
    total += keranjang[i].harga * keranjang[i].jumlah;
  }
  return total;
}
