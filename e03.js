/**
#3 ¿QUIÉN SACÓ MEJOR NOTA? 
Dificultad: Medio 
Usa .reduce() para encontrar el estudiante con la notaFinal más alta.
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
        notaFinal:2.0
    }
]
let maximo=estudiantes.reduce((acumulador,valor)=>{
    if (valor > acumulador) {
        return valor;
    } else {
        return acumulador;
    }
})
console.log(maximo.nombre,maximo.notaFinal);
