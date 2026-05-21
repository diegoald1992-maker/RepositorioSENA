/*
Programa: calcular el área de un triángulo
Autor: Diego López
Fecha: 16/9/2025
*/
//declaracion de variables
let base, altura, area=0;   
base=parseFloat(prompt("Introduce la base del triángulo"));
altura=parseFloat(prompt("Introduce la altura del triángulo"));
area=(base*altura)/2;
alert("El área del triángulo es: "+area);