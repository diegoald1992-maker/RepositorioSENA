/*
Programa: Desarrollar un programa que permita almacenar las edades de un grupo de 10 personas en un
vector de enteros y luego determine la cantidad de personas que son menores de edad, mayores
de edad, cuántos adultos mayores, la edad más baja, la edad más alta y el promedio de edades
ingresadas. Para el ejercicio anterior, suponga que un adulto mayor debe tener una edad igual o
superior a 60. Debe validar para cada ingreso, que los valores estén en un rango entre 1 y 120 años.
En caso de error deberá notificar y solicitar un nuevo valor.

Autor: Diego López
Fecha: 23/10/2025
*/
//declaración de variables
let vectoredades = [];
let menoresedad = 0, mayoresedad = 0, adultosmayores = 0, edadbaja = 0, edadalta = 0, suma = 0, promedio = 0;
let n;

//Validador número de edades
do {
    n = Number(prompt("¿Cuántas edades quieres ingresar?:"));
    if (isNaN(n) || n <= 0) {
        alert("Por favor ingrese un número mayor que 0")
    }
} while (isNaN(n) || n <= 0);

//ingreso de edades al vector
for (let x = 0; x < n; x++){
    let edad;
    do {
        edad = parseInt(prompt(`Ingrese la edad de la persona ${x+1} (entre 1 y 120):`));
        if (isNaN(edad) || edad < 1 || edad > 120) {
            alert("Edad inválida, debe estar entre 1 y 120")
        }
    } while (isNaN(edad) || edad < 1 || edad > 120);
    vectoredades.push(edad) 
    
    //menores y mayores de edad
    if (edad < 18) {
        menoresedad++;
    } else {
      mayoresedad++;  
    }

    //adultos mayores
     if (edad >= 60) {
        adultosmayores++;
    }

}

//la edad más baja
edadbaja = Math.min(...vectoredades)

//la edad más alta
edadalta = Math.max(...vectoredades)

//el promedio de edades
for (let x = 0; x < vectoredades.length; x++){
    suma += vectoredades[x]
}
promedio = suma / vectoredades.length

//resultado
 alert ("Cantidad de menores de edad: "+menoresedad+"\n"+
    "Cantidad de mayores de edad: "+mayoresedad+"\n"+
    "Cantidad de adultos mayores: "+adultosmayores+"\n"+
    "La edad más baja es: "+edadbaja+"\n"+
    "La edad más alta es: "+edadalta+"\n"+
    "El promedio de edades es: "+promedio.toFixed(2));




