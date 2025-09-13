/**
#8 OBJETOS A PRUEBA 
Dificultad: Fácil 
Elige un estudiante del arreglo e imprime sus propiedades usando Object.keys() y 
Object.values().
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
console.log(Object.keys(estudiantes[2]));
console.log(Object.values(estudiantes[2]));