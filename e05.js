/**
#5 ELIMINANDO AL REPITENTE 
Dificultad: Fácil 
Elimina del arreglo al estudiante con la peor notaFinal. 
*/
let estudiantes=[
    {
        nombre:'Luis',
        edad:23,
        notaFinal:4.5
    },
    {
        nombre:'Jose',
        edad:24,
        notaFinal:3.5
    },
    {
        nombre:'Victor',
        edad:20,
        notaFinal:2.1
    },
    {
        nombre:'Carlos',
        edad:27,
        notaFinal:6.7
    },
    {
        nombre:'Andres',
        edad:25,
        notaFinal:1.9
    }
]
let menor=estudiantes.reduce((acumulador,valor)=>{
    if (valor > acumulador) {
        return acumulador;
    } else {
        return valor;
    }
})
console.log(menor.notaFinal);
let filtrados = estudiantes.filter(est => est.notaFinal !== menor.notaFinal);
console.log(filtrados);