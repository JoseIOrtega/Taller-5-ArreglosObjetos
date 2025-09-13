/**
#16 INVENTARIO TOTALIZADO 
Dificultad: Medio 
Calcula con .reduce() cuántas unidades hay en total en stock de todos los productos. 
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
            stock:20
        },
        {
            nombre:'Leche',
            precio:1200,
            stock:20
        }
    ]
}
let totalStock = tienda.productos.reduce((acumulador, producto) => {
    return acumulador + producto.stock;
},0);
console.log('Total en stock de todos los productos: '+totalStock+' unidades.');