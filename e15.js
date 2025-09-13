/**
    #15 RESUMEN DE PRODUCTOS 
    Dificultad: Medio 
    Usa Object.entries() y .forEach() para imprimir cada propiedad de un producto como: 
    clave: valor.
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
// tienda.productos.forEach((t)=>{
//     console.log(Object.entries(t));
// })

tienda.productos.forEach((t) => {
    Object.entries(t).forEach(([clave, valor]) => {
        console.log(clave+":"+valor);
    });
});