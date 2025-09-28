function getPromotion(product, quantity) {
  let message = '';

  // Verificando las condiciones para aplicar la promoción
  if (product === 'T-shirt' && quantity >= 2) {
    message = '¡Recibes un 10% de descuento en la segunda camiseta!';
  } else if (product === 'Cap' && quantity >= 3) {
    message = '¡Obtén una gorra gratis por la compra de 3!';
  } else {
    message = 'No hay promociones para esta selección';
  }

  return message;
}

// Ejemplos 
console.log(getPromotion('T-shirt', 2)); 
//  ¡Recibes un 10% de descuento en la segunda camiseta!

console.log(getPromotion('Cap', 3)); 
// ¡Obtén una gorra gratis por la compra de 3!

console.log(getPromotion('prod1', 12)); 
//  No hay promociones para esta selección