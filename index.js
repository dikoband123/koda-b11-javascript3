let celsius = 25;
let pilihan = "kelvin";

const konversiSuhu = {
  fahrenheit: celsius * 1.8 + 32,
  kelvin: celsius + 273,
  reamur: (4 / 5) * celsius,
};

if (pilihan === "fahrenheit") {
  pilihan = konversiSuhu.fahrenheit;
  console.log("fahrenheit: " + pilihan);
} else if (pilihan === "kelvin") {
  pilihan = konversiSuhu.kelvin;
  console.log("kelvin    : " + pilihan);
} else if (pilihan === "reamur") {
  pilihan = konversiSuhu.reamur;
  console.log("reamur    : " + pilihan);
} else {
  console("Inputan anda tidak sesuai!");
}
