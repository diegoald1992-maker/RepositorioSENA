/*
Programa: calcular nota cualitativa
Autor: Diego López
Fecha: 17/9/2025
*/
//declaracion de variables
let nombre, notacuantitativa, notaCualitativa="";
nombre=(prompt("Nombre del estudiante:"));
notacuantitativa=parseInt(prompt("Introduce la nota cuantitativa del estudiante:"));
if (notacuantitativa<=59){
    notaCualitativa="D";
}
else if (notacuantitativa<=79){
    notaCualitativa="C";
}
else if (notacuantitativa<=89){
    notaCualitativa="B";
}
else{
    notaCualitativa="A";
}
alert("El estudiante "+nombre+" con una nota cuantitativa de "+notacuantitativa+" tiene una nota cualitativa de: "+notaCualitativa);