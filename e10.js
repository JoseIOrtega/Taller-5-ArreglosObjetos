/**
#10 ¿HAY STOCK? 
Dificultad: Medio 
Filtra los productos que tienen stock mayor a 0 y muéstralos en consola.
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
for(i=0;i<tienda.productos.length;i++){
    if(tienda.productos[i].stock > 0){
        console.log(tienda.productos[i].stock);
    }
}





/**
 * if(tienda.productos[i].stock>0){
        console.log(tienda.productos[i].stock);
    }
 */