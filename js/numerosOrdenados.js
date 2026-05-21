/*
Programa: Escriba un programa que lea dos vectores de números enteros ordenados ascendentemente y
luego produzca la lista ordenada de la mezcla de los dos, por ejemplo, si los dos arreglos tienen los
números 1 3 6 9 17 y 2 4 10 17, respectivamente, la lista de números en la pantalla debe ser 1 2 3 4
6 9 10 17 17. Limite los vectores a un tamaño de 5 y debe validar en cada ingreso que realmente se
estén ingresando los datos de forma ascendente.
Autor: Diego López
Fecha: 24/10/2025
*/
//declaracion de variables  
let vector1 = [], vector2 = [];

//Lectura vector 1
for (let x = 0; x < 5 ; x++) {
    let numeroValido = false
    while (!numeroValido) {
        let entrada = prompt(`Ingresa el número ${x+1} de la primera lista (ascendente)`);
        let numero = parseInt(entrada);

        if (isNaN(numero)) {
            alert("No ingresaste un número válido.")
        }
        else if (x === 0 || numero >= vector1[x - 1]){
            vector1.push(numero);
            numeroValido = true;
        }else {
            alert("No ingresaste un número válido, debe ser ascendente con respecto al anterior.");
        }
    }
}

//Lectura vector 2
for (let x = 0; x < 5 ; x++) {
    let numeroValido = false
    while (!numeroValido) {
        let entrada = prompt(`Ingresa el número ${x+1} de la segunda lista (ascendente)`);
        let numero = parseInt(entrada);

        if (isNaN(numero)) {
            alert("No ingresaste un número válido.")
        }
        else if (x === 0 || numero >= vector2[x - 1]){
            vector2.push(numero);
            numeroValido = true;
        }else {
            alert("No ingresaste un número válido, debe ser ascendente con respecto al anterior.");
        }
    }
}

//Declaración de la función
function fusionOrdenada(vector1,vector2) {
    let resultado = [];
    let y = 0;
    let z = 0;

//Fusión de los vectores
while (y < vector1.length && z < vector2.length) {
    if (vector1[y] <= vector2[z]) {
        resultado.push(vector1[y]);
        y++;
    } else {
        resultado.push(vector2[z]);
        z++;
    }
}

while (y < vector1.length) {
    resultado.push(vector1[y]);
    y++;
}
while (z < vector2.length) {
    resultado.push(vector2[z]);
    z++;
}

return resultado;
}

//resultado
let fusion = fusionOrdenada(vector1,vector2);
alert("Aquí están las dos listas combinadas: "+fusion.join(" "));