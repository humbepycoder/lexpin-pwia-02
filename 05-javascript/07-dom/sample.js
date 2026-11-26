const calificaciones = [45, 88, 92, 59, 74, 30, 100];

const resultados = calificaciones.map((nota) => {
  if (nota >= 60) {
    return `Nota ${nota}: ¡Aprueba!`;
  } else {
    return `Nota ${nota}: Reprueba`;
  }
});

console.log(resultados);

const precios = [100, 250, 50, 400, 120];

const preciosConDescuento = precios.map((precio) => {
  const precioFinal = precio * 0.85;
  return parseFloat(precioFinal.toFixed(2));
});

console.log(preciosConDescuento);

const productos = [
  { nombre: "Laptop", categoria: "tecnologia", precio: 1200 },
  { nombre: "Camisa", categoria: "ropa", precio: 35 },
  { nombre: "Mouse", categoria: "tecnologia", precio: 25 },
  { nombre: "Pantalón", categoria: "ropa", precio: 50 },
  { nombre: "Monitor", categoria: "tecnologia", precio: 300 },
];

const productosFiltrados = productos.filter((producto) => {
  return producto.categoria === "tecnologia" && producto.precio < 500;
});

console.log(productosFiltrados);

const usuarios = [
  { id: 1, nombre: "Ana", rol: "invitado" },
  { id: 2, nombre: "Carlos", rol: "editor" },
  { id: 3, nombre: "Beatriz", rol: "admin" },
  { id: 4, nombre: "David", rol: "admin" },
];

const firstAdmin = usuarios.find((usuario) => usuario.rol === "admin");

console.log(firstAdmin);

const carrito = [
  { producto: "Libro", precio: 15, cantidad: 2 },
  { producto: "Pluma", precio: 3, cantidad: 5 },
  { producto: "Cuaderno", precio: 7, cantidad: 3 },
];

const totalCarrito = carrito.reduce((acumulador, item) => {
  return acumulador + item.precio * item.cantidad;
}, 0);

console.log(totalCarrito);

const nivelesJugadores = [12, 45, 8, 30, 50, 19, 65];

jugadoresAvanzados = nivelesJugadores.filter((jugador) => {
  return jugador >= 30;
});

console.log(jugadoresAvanzados);

const inventario = [
  { nombre: "Teclado", precio: 40, stock: true },
  { nombre: "Mouse", precio: 20, stock: false },
  { nombre: "Audífonos", precio: 60, stock: true },
  { nombre: "Monitor", precio: 250, stock: false },
  { nombre: "Silla Gamer", precio: 180, stock: true },
];

const productoStock = inventario
  .filter(function(item) {return item.stock})
  .map(function(item) {return `Disponible: ${item.nombre} - $${item.precio}`});

console.log(productoStock);

const puntosRonda = [15, 30, 10, 50, 5];

const sumaTotal = puntosRonda.reduce((acumulador, puntos) => {
  return acumulador + puntos}, 0);

console.log(sumaTotal);
