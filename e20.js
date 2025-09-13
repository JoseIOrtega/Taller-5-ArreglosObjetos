/**
    #20 EL CARRITO DE COMPRAS 
    Dificultad: Difícil 
    Simula un carrito de compras donde puedes agregarProducto(nombre, cantidad) y luego 
    mostrar el total a pagar.
 */

let productos = [
    { nombre: "Cafe", precio: 1600 },
    { nombre: "Arroz", precio: 1500 },
    { nombre: "Leche", precio: 1200 }
];

let carrito = [];

function agregarProducto(nombre, cantidad) {
    let producto = productos.find(p => p.nombre === nombre);
    if (producto) {
        carrito.push({
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: cantidad
        });
        console.log("El producto "+nombre+" SI existe en la tienda.");
        console.log("Cantidad: "+cantidad);
        console.log("Producto agregado al carrito");
    } else {
        console.log("El producto "+nombre+" NO existe en la tienda.");
    }
}

function mostrarTotal() {
    let total = carrito.reduce((acum, item) => acum + (item.precio * item.cantidad), 0);
    console.log("Total a pagar:"+total);
}

agregarProducto("Pan", 5);
agregarProducto("Leche", 2);
mostrarTotal();
