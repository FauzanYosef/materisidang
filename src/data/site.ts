/** Identitas penyelenggara — ubah di sini, seluruh situs ikut berubah */
export const site = {
  organisasi: "HmI",
  komisariat: "Komisariat Sains dan Teknologi",
  cabang: "Cabang Kabupaten Bandung",
  /** Letakkan file logo di public/logo-hmi.png */
  logo: "/logo-hmi.png",
} as const;

export const penyelenggara = `${site.organisasi} ${site.komisariat} ${site.cabang}`;
