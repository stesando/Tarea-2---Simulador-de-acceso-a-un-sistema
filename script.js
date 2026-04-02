// Pedir datos
let nombre = prompt("Ingrese su nombre:");
let edad = parseInt(prompt("Ingrese su edad:"));
let contraseña = prompt("Ingrese una contraseña (mínimo 6 caracteres):");

// Validaciones
if (nombre === "" || nombre === null) {
    console.log("Error: el nombre no puede estar vacío");
} 
else if (edad < 18) {
    console.log("Acceso denegado: debes ser mayor de 18 años");
} 
else if (contraseña.length < 6) {
    console.log("Contraseña inválida");
} 
else {
    console.log("Bienvenido/a " + nombre);

    // Modificar edad
    edad = edad + 10;

    console.log(" En 10 años tendrás " + edad + " años");

    // Mostrar datos completos
    console.log("Datos del usuario:");
    console.log("Nombre: " + nombre);
    console.log("Edad futura: " + edad);
    console.log("Contraseña: " + contraseña);
}
