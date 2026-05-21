/*
Programa: calcular total compra
Autor: Diego López
Fecha: 1/10/2025
*/
//declaracion de variables
let monto, totalCompra=0
while (true){
    monto=parseFloat(prompt("Monto del la compra:"))
    if (monto==0){
        break
    }
    else if (monto<0){
        alert("No se permiten valores -0, ingrese un valor de 0 en adelante:")
        continue
    }
    else {
        totalCompra+=monto
    }
}
alert("Total compra: "+totalCompra)