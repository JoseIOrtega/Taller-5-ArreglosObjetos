/*
#2 EL APROBADO INVISIBLE 
Dificultad: Fácil 
Filtra e imprime solo los estudiantes que tienen notaFinal mayor o igual a 3.5.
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
    if(estudiantes[i].notaFinal>=3.5){
        console.log(estudiantes[i].nombre,estudiantes[i].edad,estudiantes[i].notaFinal);
    }
}