//Imprime los números del 1 al 20.

for (let x=1;x<=20;x++){
    console.log(x);
}

//Imprime los números del 20 al 1.
for (let x=20;x>=1;x--){
    console.log(x);
}

//Muestra los números pares del 1 al 50.
for (let x=2;x<=50;x+=2){
    console.log(x);
}

//Calcula la suma de los números del 1 al 100.
let suma=0;
for (let x=1;x<=100;x++){
    suma+=x
    console.log(suma);
}

//Calcula el factorial de un número (ejemplo: 5! = 1×2×3×4×5 = 120).
let factorial=1;
for (let x=1;x<=5;x++){
    factorial*=x
    console.log(factorial);
}

//Crea un arreglo con 5 nombres y muéstralos en consola uno por uno.
let nombres=["Diego", "Laura", "Lucía", "Andrea", "William"];
for (let x=0;x<nombres.length;x++)
console.log(nombres[x]);