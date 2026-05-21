/*
Una emisora con presencia en diferentes ciudades, desea conocer el rating de canciones y
cantantes más escuchados (sonados) en este semestre del año. Por lo tanto, se ha pedido a
aprendices del SENA desarrollar una solución que permita conocer la respuesta de 6 personas con
relación a sus gustos musicales. Con fines administrativos y realizar una rifa entre las personas
encuestadas, la emisora desea poder registrar de las personas entrevistadas su nombre, número de
identificación (cédula), fecha de nacimiento, correo electrónico, ciudad de residencia, ciudad de
origen. Además, se deberá poder almacenar el artista y título de hasta 3 canciones favoritas en
cada una de las personas que se ingrese. Teniendo en cuenta lo anterior, se sugiere que la solución
deberá mostrar un menú que permita las siguientes opciones:
a. Agregar una persona con los datos que se listan anteriormente.
b. Mostrar la información personal de una persona particular por medio de su posición en el
vector.
Autor: Diego López
Fecha: 24/10/2025
*/
//declaracion del vector
let personas = [];

//declaracion de la función
function menu() {
    let opcion;
    do{
      opcion = prompt(
        "Menú de la emisiora\n\n"+
        "1. Agregar una persona\n"+
        "2. Mostrar información de una persona\n"+
        "3. Salir\n\n"+
        "A continuación ingrese el número de la opción: "
    );

      switch (opcion){
          case "1":
            if (personas.length >= 6) {
                alert ("Ya se han registrado las 6 personas permitidas.");
                break;
            }
                let numeroPersona = personas.length + 1;
                let nombre = prompt(`Ingresa el nombre de la persona #${numeroPersona}:`);
                let cedula = prompt(`Ingresa la cédula de la persona #${numeroPersona}:`);
                let fechaNacimiento = prompt(`Ingresa la fecha de nacimiento de la persona #${numeroPersona}:`)
                let correo = prompt(`Ingresa el correo de la persona #${numeroPersona}:`)
                let ciudadR = prompt(`Ingresa la ciudad de residencia de la persona #${numeroPersona}:`)
                let ciudadO = prompt(`Ingresa la ciudad de origen de la persona #${numeroPersona}:`)
                let artista = prompt(`Ingresa el artista de la #${numeroPersona}:`)
                let cancion1 = prompt(`Ingresa la primera canción de la persona #${numeroPersona}:`)
                let cancion2 = prompt(`Ingresa la segunda canción de la persona #${numeroPersona}:`)
                let cancion3 = prompt(`Ingresa la tercera canción de la persona #${numeroPersona}:`)
                personas.push({
                    nombre,
                    cedula,
                    fechaNacimiento,
                    correo,
                    ciudadR,
                    ciudadO,
                    artista,
                    canciones: [cancion1,cancion2,cancion3]
                    });
              break;
           case "2":
             let posicion = prompt("Ingrese la posición (0 a 5) de la persona:");
             let p = personas[posicion];
             if (p) {
                let info = `Nombre: ${p.nombre}\nCédula: ${p.cedula}\nNacimiento: ${p.fechaNacimiento}\nCorreo: ${p.correo}\nResidencia: ${p.ciudadR}\nOrigen: ${p.ciudadO}\nCanciones favoritas:\nArtista: ${p.artista}\nCanciones favoritas:`;
                p.canciones.forEach((x, y) => {
                    info += `\n${y + 1}. ${x} - ${p.artista}`;
                });
                alert(info);
            } else {
                alert("No hay persona en esa posición.");
                }              
              break;    
           case "3":
            alert("Ha salido del menú");
              break;
           default:
              alert("Opción incorrecta, intente de nuevo.");
        }
    }while (opcion !== "3")
}

menu()