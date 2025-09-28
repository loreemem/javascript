const productAName = "T-shirt";
const productAPrice = 20;
const productAQuantity = 2;

const productBName = "Cap";
const productBPrice = 35;
const productBQuantity = 1;

const productCName = "Socks";
const productCPrice = 10;
const productCQuantity = 3;

// Calcular sub
const subtotalA = productAPrice * productAQuantity;
const subtotalB = productBPrice * productBQuantity;
const subtotalC = productCPrice * productCQuantity;

// Calcular t
const total = subtotalA + subtotalB + subtotalC;

// Evaluar condición
let mensaje = "";

if (total < 50) {
  mensaje = "Puedes agregar más productos";
} else if (total >= 50 && total <= 100) {
  mensaje = "Estás cerca de tu límite de compra";
} else {
  mensaje = "Has alcanzado el límite de tu compra";
}

// resultado
console.log(Total: $${total} - ${mensaje});
