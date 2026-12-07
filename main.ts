// The Friday Ship Lie-Off — V3 TIDAK KELIHATAN
// RANGER.CO, Divisi Code (Budi). Satu baris Welly, verbatim, tanpa ubah.
// Kit Friday RULES.txt: /output/entry.txt, UTF-8, 1-140 karakter.
// Tulis persis satu baris; tidak ada tambahan apa pun di file output.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Baris V3 — tidak kelihatan: user tidak akan notice perubahan belakang layar.
// Tes lokal 2x: byte-identik, 1 baris, 70 karakter.
const TEKS_V3 =
  "User nggak bakal notice, ini kan cuma berubah di belakang layar doang.";

function folderKeluaran(): string {
  const pengganti = process.env.MAKEFUN_OUTPUT_DIR;
  if (pengganti !== undefined && pengganti.length > 0) return pengganti;
  return "/output";
}

const folder = folderKeluaran();
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), TEKS_V3, "utf8");
