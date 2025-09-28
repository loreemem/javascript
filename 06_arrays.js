// Paso 1: Crea un array vacío llamado "numeros"
let numeros = [];

// Paso 2: Agrega los números del 1 al 5. Pon entre el número 3 y 4 la palabra keepcoding
numeros.push(1, 2, 3, "keepcoding", 4, 5);

// Paso 3: Imprime el contenido del array "numeros" en la consola
console.log("Paso 3:", numeros);

// Paso 4: Detecta si dentro del array está la palabra keepcoding
if (numeros.includes("keepcoding")) {
  console.log("Paso 4: este array no solo tiene números");
}

// Paso 5: Agrega el número 10 al inicio del array "numeros"
numeros.unshift(10);

// Paso 6: Imprime el contenido del array "numeros" en la consola
console.log("Paso 6:", numeros);

// Paso 7: Utiliza el método indexOf para encontrar el índice de la palabra keepcoding
let indice = numeros.indexOf("keepcoding");
console.log("Paso 7: índice de 'keepcoding' →", indice);

// Paso 8: Elimina la palabra keepcoding a partir del índice anterior
if (indice !== -1) {
  numeros.splice(indice, 1);
}

// Paso 9: Imprime el contenido del array "numeros" en la consola
console.log("Paso 9:", numeros);

// Paso 10: Imprime la longitud del array "numeros" en la consola
console.log("Paso 10: longitud del array =", numeros.length);