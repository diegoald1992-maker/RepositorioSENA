/*
Programa: contar temperaturas en rangos utilizando vectores
Autor: Diego López
Fecha: 6/10/2025
*/
//declaracion de variables  
let N, temperatura, c1=0, c2=0, c3=0
//Declaración del vector
let vectorTemp=[]
N=parseInt(prompt("Cantidad de temperaturas:"))
//Llenar el vector
for(let x=0;x<N;x++){
    temperatura=parseFloat(prompt("Temperatura:"))
    vectorTemp.push(temperatura)
}
for(let y of vectorTemp){
    if(y<=20){
        c1++
    }
    else if(y<=40){
        c2++
    }
    else{
        c3++
    }
}
alert("Cantidad de temperaturas menores o iguales que 20: "+c1)
alert("Cantidad de temperaturas entre 20 y 40: "+c2)
alert("Cantidad de temperaturas mayores de 40: "+c3)