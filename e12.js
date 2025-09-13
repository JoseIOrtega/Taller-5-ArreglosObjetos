/**
#12 EL IVA INVISIBLE 
Dificultad: Medio 
Usa .map() para retornar un nuevo arreglo que contenga nombre y precioConIVA 
(precio + 19%).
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
let nuevoDato = tienda.productos.map(l => {
    return 'Nombre Producto: '+l.nombre+' '+'PrecioIva: '+(l.precio+l.precio*0.19);
});
console.log(nuevoDato);