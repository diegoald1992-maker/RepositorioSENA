/*
Programa: calcular nota definitiva de un estudiante
Autor: Diego López
Fecha: 16/9/2025
*/
//declaracion de variables
let nombre,nr1,nr2,nr3,nr4,nr5,ni,definitiva=0;   
nombre=(prompt("Nombre del estudiante"));
nr1=parseFloat(prompt("Introduce la nota del reto 1"));
nr2=parseFloat(prompt("Introduce la nota del reto 2"));
nr3=parseFloat(prompt("Introduce la nota del reto 3"));
nr4=parseFloat(prompt("Introduce la nota del reto 4"));
nr5=parseFloat(prompt("Introduce la nota del reto 5"));
ni=parseFloat(prompt("Introduce la nota de inglés"));
definitiva=nr1*0.1+nr2*0.1+nr3*0.2+nr4*0.2+nr5*0.2+ni*0.2
alert("La nota definitiva para el estudiante "+nombre+" es: "+definitiva);