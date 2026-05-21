/*
Programa: Desarrollar un programa que permita calcular el área o perímetro de algunas figuras planas
Autor: Diego López
Fecha: 17/10/2025
*/
//declaración de variables
let ladoa, ladob, ladoc, radio, h
//funciones
function perimetrotriangulo (ladoa, ladob, ladoc) {
    return ladoa + ladob + ladoc;
} 
function areatriangulo (ladob, h) {
    return (ladob*h)/2
}
function perimetrorectangulo (ladoa, ladob) {
    return 2*(ladob+ladoa);
}   
function arearectangulo (ladob, ladoa) {
    return ladob * ladoa
}
function perimetrocuadrado (ladoa) {
    return 4 * ladoa
}
function areacuadrado (ladoa) {
    return Math.pow (ladoa,2)
}
function perimetrocirculo (radio) {
    return 2 * Math.PI * radio
}
function areacirculo (radio) {
    return Math.PI * Math.pow (radio,2)
}
function normalizarTexto(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
//Programa principal

let figuranormalizada   

do {
    var figura = prompt("¿Quieres calcular un triángulo, rectángulo, cuadrado o circulo?:");
    figuranormalizada = normalizarTexto(figura ?? "")
    
    switch (figuranormalizada.toLowerCase()) {
        case "triangulo":
            var elecciontriangulo = prompt("¿Quiéres calcular el área o el perímetro del triángulo?:");
            var elecciontriangulonormalizado = normalizarTexto(elecciontriangulo ?? "");
            switch (elecciontriangulonormalizado.toLowerCase()) {
                case "perimetro" :
                    ladoa = parseFloat(prompt("Ingresa el lado A del triángulo:"));
                    ladob = parseFloat(prompt("Ingresa el lado B del triángulo:"));
                    ladoc = parseFloat(prompt("Ingresa el lado C del triángulo:"));
                    var ptriangulo = perimetrotriangulo(ladoa,ladob,ladoc);
                    alert("El perímetro del triángulo es: "+ptriangulo);
                break;

                case "area" :
                    ladob = parseFloat(prompt("Ingresa el lado del triángulo:"));
                    h = parseFloat(prompt("Ingresa la altura del triángulo:"));
                    var atriangulo = areatriangulo (ladob, h);
                    alert("El área del triángulo es: "+atriangulo);
                    break;
            }
  
        break; 
            
        case "rectangulo":   
            var eleccionrectangulo = prompt("¿Quiéres calcular el área o el perímetro del rectángulo?:");
            var eleccionrectangulonormalizado = normalizarTexto(eleccionrectangulo ?? "");
            switch (eleccionrectangulonormalizado.toLowerCase()) {
                case "perimetro" :
                    ladoa = parseFloat(prompt("Ingresa el lado A del rectángulo:"));
                    ladob = parseFloat(prompt("Ingresa el lado B del rectángulo:"));
                    var prectangulo = perimetrorectangulo (ladoa,ladob);
                    alert("El perímetro del rectángulo es: "+prectangulo);
                break;

                case "area" : 
                    ladoa = parseFloat(prompt("Ingresa el lado A del rectángulo:"));
                    ladob = parseFloat(prompt("Ingresa el lado B del rectángulo:"));  
                    var arectangulo = arearectangulo (ladob, ladoa);
                    alert("El área del rectángulo es: "+arectangulo);
                break;
            }

        break; 

        case "cuadrado":   
            var eleccioncuadrado = prompt("¿Quiéres calcular el área o el perímetro del cuadrado?:");
            var eleccioncuadradonormalizado = normalizarTexto(eleccioncuadrado ?? "");
            switch (eleccioncuadradonormalizado.toLowerCase()) {
                case "perimetro" :
                    ladoa = parseFloat(prompt("Ingresa un lado del cuadrado:"));
                    var pcuadrado = perimetrocuadrado (ladoa);
                    alert("El perímetro del cuadrado es: "+pcuadrado);
                break;

                case "area" : 
                    ladoa = parseFloat(prompt("Ingresa un lado del cuadrado:")); 
                    var acuadrado = areacuadrado (ladoa);
                    alert("El área del cuadrado es: "+acuadrado);
                break;    
            }

        break;    


        case "circulo":
            var eleccioncirculo = prompt("¿Quiéres calcular el área o el perímetro del circulo?:");   
            var eleccioncirculonormalizado = normalizarTexto(eleccioncirculo ?? "");
            switch (eleccioncirculonormalizado.toLowerCase()) {
                case "perimetro" :
                    radio = parseFloat(prompt("Ingresa el radio del círculo:"));
                    var pcirculo = perimetrocirculo (radio);
                    alert("El perímetro del círculo es:"+pcirculo);
                break;    

                case "area" : 
                    radio = parseFloat(prompt("Ingresa el radio del círculo:"));
                    var acirculo = areacirculo (radio);
                    alert("El áreal del círculo es :"+acirculo);
                break;    
            }

        break;     

        default:
            alert("Opción no válida. Inténtalo de nuevo.");
        break;     
        
    }        


} while (
    figuranormalizada.toLowerCase() !== "triangulo" &&
    figuranormalizada.toLowerCase() !== "rectangulo" &&
    figuranormalizada.toLowerCase() !== "cuadrado" &&
    figuranormalizada.toLowerCase() !== "circulo"
);
