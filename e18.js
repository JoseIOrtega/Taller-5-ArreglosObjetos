/**
    #18 COMPROBANDO PROPIEDADES 
    Dificultad: Fácil 
    Verifica si un producto tiene la propiedad precioOferta usando hasOwnProperty().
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
for(i=0;i<tienda.productos.length;i++){
    console.log(tienda.productos[i].hasOwnProperty("precioOferta"));
}

