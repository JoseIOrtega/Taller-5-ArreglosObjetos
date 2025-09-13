/**
#11 BUSCANDO EL PRODUCTO 
Dificultad: Fácil 
Usa .find() para buscar un producto por nombre dentro del arreglo de productos de la 
tienda.
 */
let tienda={
    nombre:'Carlos',
    ubicacion:'Santa elena',
    productos:[
        {
            nombre:'Cafe',
            precio:1600,
            stock:15
        },
        {
            nombre:'Arroz',
            precio:1500,
            stock:20
        },
        {
            nombre:'Leche',
            precio:1200,
            stock:0
        }
    ]
}
let encontrado = Object.values(tienda.productos).find(p => p.nombre === "Leche");
console.log(encontrado.nombre,encontrado.precio,encontrado.stock);