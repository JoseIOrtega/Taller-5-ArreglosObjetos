/**
#6 AÑADIENDO UN NUEVO ESTUDIANTE 
Dificultad: Fácil 
Agrega un nuevo estudiante al arreglo usando .push().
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
estudiantes.push({
    nombre:'Juan',
    edad:27,
    notaFinal:3.7
})
console.log(estudiantes);