/**
#17 RETIRO DE PRODUCTOS AGOTADOS 
Dificultad: Medio 
Elimina del arreglo todos los productos cuyo stock sea igual a 0 usando .filter().
 */
let tienda={
    nombre:'Carlos',
    ubicacion:'Santa elena',
    productos:[
        {
            nombre:'Cafe',
            precio:1600,
            stock:20
        },
        {
            nombre:'Arroz',
            precio:1500,
            stock:0
        },
        {
            nombre:'Leche',
            precio:1200,
            stock:20
        }
    ]
}
let filtrados = tienda.productos.filter(est => est.stock !== 0);
console.log(filtrados);