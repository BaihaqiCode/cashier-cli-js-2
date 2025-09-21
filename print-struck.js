import { totalBelanja } from "./total-belanja.js";
import { keranjang } from "./app.js";
import {formatRupiah} from "./format-rupiah.js";

export function printStruk() {
  console.log("\n=== Struk Anda ===");
  for (let i = 0; i < keranjang.length; i++) {
    const isiKeranjang = keranjang[i];
    console.log(
      `${i + 1}. ${isiKeranjang.nama} x ${isiKeranjang.jumlah} - ${
        isiKeranjang.harga
      } = Rp${formatRupiah(isiKeranjang.harga * isiKeranjang.jumlah)}`
    );
  }
  const total = totalBelanja();

  let diskon = 0;
  if (total > 100000) {
    diskon = Math.round(total * 0.1);
  }

  const totalBayar = total - diskon;

  console.log("-------------------------");
  console.log(`Total    : Rp${formatRupiah(total)}`);
  console.log(`Diskon   : Rp${formatRupiah(diskon)}`);
  console.log(`Bayar    : Rp${formatRupiah(totalBayar)}`);
  console.log("=========================\n");
}