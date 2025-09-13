/**
    #19 MENSAJE PERSONALIZADO PARA CADA CLIENTE 
    Dificultad: Medio 
    Crea un arreglo de clientes, y genera con .map() un mensaje de bienvenida para cada 
    uno. 
 */
let clientes = [
    {
        nombre: "Pedro",
        edad: 28,
        ciudad: "Bogotá"
    },
    {
        nombre: "Luis",
        edad: 35,
        ciudad: "Medellín"
    },
    {
        nombre: "Andres",
        edad: 22,
        ciudad: "Cali"
    }
];
let mensajes = clientes.map(l => {
    return 'Bienvenido '+ l.nombre +' es un gusto conocerte.';
});
console.log(mensajes);