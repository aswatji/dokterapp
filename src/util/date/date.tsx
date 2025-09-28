const hariIndo = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];
const bulanIndo = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export function formatTanggalIndo(dateString: string) {
  // Mendukung "2025-07-17" atau "17-07-2025"
  let parts = dateString.split("-");
  let dateObj: Date;
  if (parts.length === 3) {
    if (parts[0].length === 4) {
      // "2025-07-17"
      dateObj = new Date(
        Number(parts[0]),
        Number(parts[1]) - 1,
        Number(parts[2])
      );
    } else {
      // "17-07-2025"
      dateObj = new Date(
        Number(parts[2]),
        Number(parts[1]) - 1,
        Number(parts[0])
      );
    }
  } else {
    dateObj = new Date(dateString);
  }
  const hari = hariIndo[dateObj.getDay()];
  const tanggal = dateObj.getDate();
  const bulan = bulanIndo[dateObj.getMonth()];
  const tahun = dateObj.getFullYear();
  return `${hari}, ${tanggal} ${bulan} ${tahun}`;
}

export function getCurrentDateTime() {
  const today = new Date();
  const hour = today.getHours();
  const minutes = today.getMinutes();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  return {
    time: `${hour} : ${minutes} ${hour >= 12 ? "PM" : "AM"}`,
    date: `${day}-${month}-${year}`,
    timestamp: today.getTime(),
    tanggalIndo: formatTanggalIndo(
      `${year}-${month < 10 ? "0" : ""}${month}-${day < 10 ? "0" : ""}${day}`
    ),
  };
}
