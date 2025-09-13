/**
#13 COMPRA SIMULADA 
Dificultad: Difícil 
Crea la función venderProducto(nombre, cantidad) que actualiza el stock del producto si 
hay suficiente, o da un mensaje de error.
*/
function venderProducto(nombreProducto, cantidadProducto){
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
    for(i=0;i<tienda.productos.length;i++){
        if(nombreProducto==tienda.productos[i].nombre){
            tienda.productos[i].stock=tienda.productos[i].stock-cantidadProducto;
            if(tienda.productos[i].stock <= 0){
                console.log('No hay mas unidades del producto');
                tienda.productos[i].stock=0;
            }
        }
        console.log(tienda.productos[i].nombre,tienda.productos[i].stock);
    }

};
venderProducto('Cafe',10);

