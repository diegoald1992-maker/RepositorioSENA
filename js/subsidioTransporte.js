/*
Programa: calcular subsidio de transporte
Autor: Diego López
Fecha: 17/9/2025
*/
//declaracion de variables
let nombre, salario, subsidio=0;
nombre=(prompt("Nombre del empleado:"));
salario=parseFloat(prompt("Introduce el salario del empleado:"));
if (salario<=1500000){
    subsidio=150000;
}
else{
    subsidio=0;
}
alert("El empleado "+nombre+" con un salario de "+salario+" tiene un subsidio de transporte de: "+subsidio);