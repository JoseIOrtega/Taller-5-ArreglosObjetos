/**
#7 LISTADO DE APROBADOS/REPROBADOS 
Dificultad: Medio 
Agrega una nueva propiedad estado que indique si cada estudiante está “Aprobado” o 
“Reprobado”.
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
for(i=0;i<estudiantes.length;i++){
    if(estudiantes[i].notaFinal>3.0){
        estudiantes[i].estado='Aprobado';
    }else{
        estudiantes[i].estado='Reprobado';
    }
}
console.log(estudiantes);