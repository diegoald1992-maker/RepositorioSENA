/*
Programa: facturación servicio de agua con funciones
Autor: Diego López
Fecha: 20/9/2025
*/
//declaracion de variables
let N, codigo, nombre, estado, estrato, consumo, tarifaBasica=0, valorConsumo=0, valorFactura=0,cantidadSuspendidos=0, totalFacturacion=0
//Funciones
function facturacion(estrato, consumo){
    let tarifaBasica=0, valorConsumo=0, valorFactura=0
    switch(estrato){
            case 1:tarifaBasica=10000;break;
            case 2:tarifaBasica=20000;break;
            case 3:tarifaBasica=30000;break;
            case 4:tarifaBasica=45000;break;
            case 5:tarifaBasica=60000;break;
            case 6:tarifaBasica=70000;break;        
        }
        valorConsumo=consumo*200
        valorFactura=tarifaBasica+valorConsumo
        alert("El usuario "+nombre+" con una tarifa básica de "+tarifaBasica+" y un valor de consumo de "+valorConsumo+", paga un valor total de: "+valorFactura)

        return valorFactura
}
//Programa principal
N=parseInt(prompt("Cantidad de usuarios:"))
for (let x=0;x<N;x++){
    codigo=parseInt(prompt("Código usuario:"))
    nombre=prompt("Nombre:")
    estado=prompt("Estado (V o S):")
    estrato=parseInt(prompt("Estrato(1, 2, 3, 4, 5, 6):"))
    consumo=parseInt(prompt("Consumo del mes:"))
    if (estado=="V"){
        
        //Llamado a la función
        valorFactura=facturacion(estrato,consumo)

        totalFacturacion+=valorFactura
    }
    else{
        cantidadSuspendidos++
    }
}
alert("El total de la facturación es "+totalFacturacion+". La cantidad de suspendidos es "+cantidadSuspendidos+".")
