/*
Programa: calcular los honorarios de un docente
Autor: Diego López
Fecha: 20/9/2025
*/
//declaracion de variables
let nombre, categoria, horas, honorarios=0
nombre=prompt("Nombre del docente:")
categoria=parseInt(prompt("Categoría (1, 2, 3, 4, 5):"))
horas=parseFloat(prompt("Horas laboradas:"))
switch(categoria){
    case 1: honorarios=horas*40000;break
    case 2: honorarios=horas*50000;break
    case 3: honorarios=horas*65000;break
    case 4: honorarios=horas*80000;break
    case 5: honorarios=horas*90000;break
}
alert("El docente "+nombre+" tiene honorarios por valor de "+honorarios)