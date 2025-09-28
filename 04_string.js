<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Promociones</title>
</head>
<body>
  <script>
    // datos al usuario
    const selectedProduct = prompt('Ingresa el nombre del producto');
    const selectedQuantity = parseInt(prompt('Ingresa la cantidad'));

    // Variable 
    let mensaje = "";

    // Condiciones de promociones
    if (selectedProduct === "T-shirt" && selectedQuantity >= 2) {
      mensaje = "¡Recibes un 10% de descuento en la segunda camiseta!";
    } else if (selectedProduct === "Cap" && selectedQuantity >= 3) {
      mensaje = "¡Obtén una gorra gratis por la compra de 3!";
    } else {
      mensaje = "No hay promociones para esta selección";
    }

    // resultado
    console.log(mensaje);
    alert(mensaje); //  también lo puedes mostrar en pantalla
  </script>
</body>
</html>