/**
#9 LA TIENDA MISTERIOSA 
Dificultad: Medio 
Crea un objeto tienda con nombre, ubicacion, y un arreglo productos, donde cada 
producto tiene nombre, precio y stock. 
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
            nombre:'leche',
            precio:1200,
            stock:0
        }
    ]
}
console.log(tienda.nombre,tienda.ubicacion,tienda.productos);

