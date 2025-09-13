/**
    #14 DUPLICANDO LA TIENDA 
    Dificultad: Fácil 
    Usa Object.assign() para duplicar el objeto tienda, cambia el nombre y demuestra que 
    son objetos independientes. 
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

let tienda2 = Object.assign({},tienda);
tienda2.nombre = 'Esteban';
console.log(tienda);
console.log(tienda2);


