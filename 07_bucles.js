/*
Dado este listado de valores, crea un programa que separe los números pares de los impares en dos arrays diferentes.
*/
const numbers = [1, 2, 33, 41, 5, 60, 74, 87, 90, 101, null, '', false, NaN];

let evenNumbers = []; // Array para almacenar números pares
let oddNumbers = [];  // Array para almacenar números impares

// Recorremos el array
for (let i = 0; i < numbers.length; i++) {
  let value = numbers[i];

  // Verificamos que sea un número válido
  if (typeof value === "number" && !isNaN(value)) {
    if (value % 2 === 0) {
      evenNumbers.push(value); // Par
    } else {
      oddNumbers.push(value); // Impar
    }
  }
}

// Paso final: mostrar resultados fuera del bucle
console.log("Números pares:", evenNumbers);
console.log("Números impares:", oddNumbers);