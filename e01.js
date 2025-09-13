/**
    #1 LOS ESTUDIANTES DEL SALÓN 
    Dificultad: Fácil 
    Crea un arreglo de objetos con 5 estudiantes, cada uno con nombre, edad y notaFinal. 
    Imprime todos en consola. 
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
for(i=0;i<estudiantes.length;i++){
    console.log(estudiantes[i].nombre,estudiantes[i].edad,estudiantes[i].notaFinal);
}
