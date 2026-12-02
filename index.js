let celsius = 25;

const konversiSuhu = {
  fahrenheit: celsius * 1.8 + 32,
  kelvin: celsius + 273,
  reamur: (4 / 5) * celsius,
};

console.log("fahrenheit: " + konversiSuhu.fahrenheit);
console.log("kelvin    : " + konversiSuhu.kelvin);
console.log("reamur    : " + konversiSuhu.reamur);
