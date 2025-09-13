/**
#4 TOP DE NOMBRES 
Dificultad: Fácil 
Usa .map() para crear un arreglo nuevo solo con los nombres de los estudiantes.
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

let nuevoDato = estudiantes.map(l => {
    return l.nombre;
});
console.log(nuevoDato);