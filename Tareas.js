"use strict";

const prompt = require("prompt-sync")({ sigint: true });//este sirve para cortar la ejecucion con ctrl+c

//hacemos un struct (De mentiritas porque en el fondo para js todo es un objeto)
let Tarea = {
    nombre: "",
    descripcion: "Sin descripcion", //aca va la descripcion, que puede estar vacia
    dificultad: 1,               //esa va a ser 1=facil, 2=media, 3=dificil,
    estado: 1,                      //1=Pendiente, 2=En curso, 3=Terminada
    fechaCreacion: new Date(),      //aca va a ir la fecha de creacion, que se setea sola
    fechaEdicion: new Date(),      //aca va a ir la fecha de edicion, que se setea sola
    fechaVencimiento: "Sin datos"  //aca va a ir la fecha de vencimiento, que se setea sola
}

//funcion para formatear la fecha en formato dd/mm/aaaa
function formatoFecha(fechaCualquiera) {
    let año = fechaCualquiera.getFullYear();
    let mes = fechaCualquiera.getMonth() + 1; // Sumar 1 al mes para obtener un valor legible (enero es 1)
    let dia = fechaCualquiera.getDate();

    let fechaFinal = dia + "/" + mes + "/" + año;
    return fechaFinal;
}

//funcion para agregar una tarea
function agregarTarea(arrTareas, cantTareas) {
    let entrada;
    let tempFecha = new Date();

    // Primero declaramos y le asignamos los atributos al objeto
    let nuevaTarea = { ...Tarea };

    entrada = prompt("Ingrese el título de la tarea (Al menos 4 caracteres):");
    while (entrada.length < 4) {
        console.log("Titulo invalido o vacio, intentelo de nuevo");
        entrada = prompt("Ingrese el titulo de la tarea (al menos 4 caracteres):");
    }
    nuevaTarea.nombre = entrada;
    entrada = prompt("Ingrese la descripcion de la tarea:");
    if (entrada.length > 0) {
        nuevaTarea.descripcion = entrada;
    }
    entrada = prompt("Ingrese la dificultad de la nueva tarea [1] Fácil [2] Media [3] Dificil: ");
    entrada = control(entrada);
    if (entrada.length > 0) {
        nuevaTarea.dificultad = parseInt(entrada);
    }

    entrada = prompt("Ingrese el estado de la nueva tarea [1] Pendiente [2] En curso [3] Terminada: ");
    entrada = control(entrada);
    if (entrada.length > 0) {
        nuevaTarea.estado = parseInt(entrada);
    }

    tempFecha = new Date(prompt(`¿Cuando vence? (formato: aaaa/mm/dd): `));

    if (tempFecha == "Invalid Date") {
        console.log("Fecha invalida, se guardará como 'Sin Datos'");
    }
    else {
        nuevaTarea.fechaVencimiento = formatoFecha(tempFecha);
    }

    // Y ahora lo metemos en el arreglo
    arrTareas.push(nuevaTarea);
    cantTareas++;

    console.log("Tarea agregada con exito!");
    console.log("Presione enter para continuar");
    entrada = prompt("");
    return cantTareas;
}


//funcion para ver detalle de una tarea
function detalleTarea(arrTareas) {
    //console.clear();
    let entrada = prompt("Ingrese el número de tarea para ver en detalle o '0' para volver al menu: ");
    let opMenuesAdentro = parseInt(entrada);
    while (isNaN(opMenuesAdentro) || opMenuesAdentro < 0 || opMenuesAdentro > arrTareas.length) {
        entrada = prompt("Opción invalida, intentelo de nuevo: ");
        opMenuesAdentro = parseInt(entrada);
    }

    if (opMenuesAdentro !== 0) {
        console.log(`Título: ${arrTareas[opMenuesAdentro - 1].nombre}`);
        console.log(`Descripción: ${arrTareas[opMenuesAdentro - 1].descripcion}`);
        let estadoConTexto = mostrarEstado(arrTareas[opMenuesAdentro - 1].estado);
        console.log(`Estado: ${estadoConTexto}`);
        //console.log(`Estado: ${arrTareas[opMenuesAdentro - 1].estado}`);
        let dificultadConEmoji = mostrarDificultad(arrTareas[opMenuesAdentro - 1].dificultad);
        console.log(`Dificultad: ${dificultadConEmoji}`);
        //console.log(`Dificultad: ${arrTareas[opMenuesAdentro - 1].dificultad}`);
        console.log(`Fecha de creación: ${arrTareas[opMenuesAdentro - 1].fechaCreacion}`);
        console.log(`Fecha de vencimiento: ${arrTareas[opMenuesAdentro - 1].fechaVencimiento}`);

        entrada = prompt("Presione enter para continuar o E para editar la tarea: ");

        while (entrada !== "e" && entrada !== "E" && entrada !== "") {
            console.log("Opción invalida, intentelo de nuevo");
            entrada = prompt("Ingrese la opción: ");
        }

        if (entrada === "e" || entrada === "E") {
            editarTarea(opMenuesAdentro, arrTareas);

        }
        else {
            console.log("Volviendo al menu...");
        }

    } else {
        console.log("Volviendo al menu...");
    }
}

//funcion para editar una tarea
function editarTarea(indice, arrTareas) {
    let entrada;
    let tempFecha = new Date();
    console.log('Ingrese un espacio para vaciar el campo (o ir al valor por default), enter para conservar el valor o una nueva entrada para modificarlo: ');
    entrada = prompt("Ingrese la nueva descripcion de la tarea: ");

    if (entrada == " ") {
        arrTareas[indice - 1].descripcion = "";
    }
    else if (entrada !== "") {
        arrTareas[indice - 1].descripcion = entrada;
    }

    entrada = prompt("Ingrese la nueva dificultad de la tarea [1] Fácil [2] Media [3] Dificil: ");
    if (entrada == " ") {
        arrTareas[indice - 1].dificultad = 1;
    }
    else if (entrada !== "") {
        entrada = control(entrada); //llamamos a la funcion control para validar la entrada
        arrTareas[indice - 1].dificultad = parseInt(entrada);
    }

    entrada = prompt("Ingrese el nuevo estado de la tarea [1] Pendiente [2] En curso [3] Terminada: ");
    if (entrada == " ") {
        arrTareas[indice - 1].estado = 1;
    }
    else if (entrada !== "") {
        entrada = control(entrada); //llamamos a la funcion control para validar la entrada
        arrTareas[indice - 1].estado = parseInt(entrada);
    }

    tempFecha = new Date(prompt(`Ingrese nueva fecha de vencimiento: (formato: aaaa/mm/dd): `));
    if (entrada == " ") {
        arrTareas[indice - 1].fechaVencimiento = "Sin datos";
    }
    else if (tempFecha == "Invalid Date") {
        console.log("Fecha invalida, se guardará como 'Sin Datos'");
        arrTareas[indice - 1].fechaVencimiento = "Sin datos";
    }
    else {
        arrTareas[indice - 1].fechaVencimiento = formatoFecha(tempFecha);
    }

    arrTareas[indice - 1].fechaEdicion = new Date(); //actualizamos la fecha de edicion
    console.log("Tarea editada con exito!");
    console.log("Presione enter para continuar");
    entrada = prompt("");
}

//funcion para ver las tareas segun estado
/**
 * Muestra las tareas que tienen el estado especificado y permite ver el detalle de una tarea seleccionada.
 * Si no hay tareas con ese estado, informa al usuario.
 *
 * @param {Array<Object>} arrTareas - Arreglo de tareas.
 * @param {number} cantTareas - Cantidad de tareas en el arreglo.
 * @param {number} estadoBuscado - Estado de las tareas a filtrar (1=Pendiente, 2=En curso, 3=Terminada).
 */
//el doble asterisco es para documentacion
function verTareaFiltro(arrTareas, cantTareas, estadoBuscado) {
    let bandera = false;
    for (let i = 0; i < cantTareas; i++) {
        if (arrTareas[i].estado === estadoBuscado) {
            console.log(`Tarea N° [${i + 1}]: ${arrTareas[i].nombre}`);
            bandera = true;
        }
    }
    if (bandera === false) {
        console.log("No hay tareas con ese estado");
        console.log("Presione enter para continuar");
        let entrada = prompt("");
    }
    else {//si hay que cumplen, pedimos que ingrese el numero de tarea para ver detalle
        detalleTarea(arrTareas);
    }
}

//funcion para buscar tareas por nombre -> indexOf= Retorna la posición de la primera aparición de e o -1 si no lo ha encontrado.
function buscarConIndexOf(arrTareas, entrada) {
    //tenemos que ver las mayusculas y minusculas
    entrada = entrada.toLowerCase();
    for (let i = 0; i < arrTareas.length; i++) {
        if (arrTareas[i].nombre.toLowerCase().indexOf(entrada) !== -1) {
            console.log(`Tarea N° [${i + 1}]: ${arrTareas[i].nombre}`);
        }
    }
}


//Funcion para mostrar la dificultad con emojis
function mostrarDificultad(dificultad) {
    switch (dificultad) {
        case 1:
            return "😎🟡🟡"; // o 🌕🌑🌑//por si los emojis son confusos
        case 2:
            return "😐😐🟡"; // o 🌕🌕🌑
        case 3:
            return "😭😭😭"; // o 🌕🌕🌕
        default:
            return "???"; // si se cargó algo inválido (no deberia pasar)
    }
}

function mostrarEstado(estado) {
    switch (estado) {
        case 1:
            return "Pendiente";
        case 2:
            return "En curso";
        case 3:
            return "Terminada";
        default:
            return "???"; // si se cargó algo inválido (no deberia pasar)
    }
}

//funcion control para estados y dificultades
function control(entrada) {
    while (entrada !== "1" && entrada !== "2" && entrada !== "3" && entrada !== "") {
        console.log("Opción invalida, intentelo de nuevo");
        entrada = prompt("Ingrese la opción: ");
    }
    return parseInt(entrada);
}



//funcion principal
function main() {

    let arrTareas = [];
    let cantTareas = 0;
    let opMenuPrincipal = -1;
    let entrada, opMenuesAdentro;
    while (opMenuPrincipal !== 0) {
        console.clear();
        console.log(`
    ██████╗░██╗███████╗███╗░░██╗██╗░░░██╗███████╗███╗░░██╗██╗██████╗░░█████╗░  ░█████╗░██╗░░░░░
    ██╔══██╗██║██╔════╝████╗░██║██║░░░██║██╔════╝████╗░██║██║██╔══██╗██╔══██╗  ██╔══██╗██║░░░░░
    ██████╦╝██║█████╗░░██╔██╗██║╚██╗░██╔╝█████╗░░██╔██╗██║██║██║░░██║██║░░██║  ███████║██║░░░░░
    ██╔══██╗██║██╔══╝░░██║╚████║░╚████╔╝░██╔══╝░░██║╚████║██║██║░░██║██║░░██║  ██╔══██║██║░░░░░
    ██████╦╝██║███████╗██║░╚███║░░╚██╔╝░░███████╗██║░╚███║██║██████╔╝╚█████╔╝  ██║░░██║███████╗
    ╚═════╝░╚═╝╚══════╝╚═╝░░╚══╝░░░╚═╝░░░╚══════╝╚═╝░░╚══╝╚═╝╚═════╝░░╚════╝░  ╚═╝░░╚═╝╚══════╝
    
    ███╗░░░███╗███████╗███╗░░██╗██╗░░░██╗  ██████╗░███████╗  ████████╗░█████╗░██████╗░███████╗░█████╗░░██████╗██╗
    ████╗░████║██╔════╝████╗░██║██║░░░██║  ██╔══██╗██╔════╝  ╚══██╔══╝██╔══██╗██╔══██╗██╔════╝██╔══██╗██╔════╝██║
    ██╔████╔██║█████╗░░██╔██╗██║██║░░░██║  ██║░░██║█████╗░░  ░░░██║░░░███████║██████╔╝█████╗░░███████║╚█████╗░██║
    ██║╚██╔╝██║██╔══╝░░██║╚████║██║░░░██║  ██║░░██║██╔══╝░░  ░░░██║░░░██╔══██║██╔══██╗██╔══╝░░██╔══██║░╚═══██╗╚═╝
    ██║░╚═╝░██║███████╗██║░╚███║╚██████╔╝  ██████╔╝███████╗  ░░░██║░░░██║░░██║██║░░██║███████╗██║░░██║██████╔╝██╗
    ╚═╝░░░░░╚═╝╚══════╝╚═╝░░╚══╝░╚═════╝░  ╚═════╝░╚══════╝  ░░░╚═╝░░░╚═╝░░╚═╝╚═╝░░╚═╝╚══════╝╚═╝░░╚═╝╚═════╝░╚═╝ `);
        console.log(`   
            ╔═══════════════════════════════════╗
            ║      [1] Ver mis tareas           ║
            ║      [2] Buscar mis tareas        ║
            ║      [3] Agregar una tarea        ║​
            ║      [0] Salir                    ║​
            ╚═══════════════════════════════════╝ `);

        entrada = prompt("Ingrese la opción: ");
        opMenuPrincipal = parseInt(entrada);

        switch (opMenuPrincipal) {
            case 1:
                console.clear();
                if (cantTareas > 0) {
                    console.log(`¿Que tareas deseas ver?

                        ╔═══════════════════════════════════╗
                        ║      [1] Todas                    ║
                        ║      [2] Pendientes               ║
                        ║      [3] En curso                 ║​
                        ║      [4] Terminadas               ║​
                        ║​      [0] Salir                    ║​
                        ╚═══════════════════════════════════╝ `);
                    entrada = prompt("Indique la opción: ");
                    opMenuesAdentro = parseInt(entrada);

                    switch (opMenuesAdentro) {
                        case 1:
                            //console.clear();
                            for (let i = 0; i < cantTareas; i++) {
                                console.log(`Tarea N° [${i + 1}]: ${arrTareas[i].nombre}`);
                            }
                            detalleTarea(arrTareas);
                            break;
                        case 2:
                            verTareaFiltro(arrTareas, cantTareas, 1);
                            break;

                        case 3:
                            verTareaFiltro(arrTareas, cantTareas, 2);
                            break;

                        case 4:
                            verTareaFiltro(arrTareas, cantTareas, 3);
                            break;

                        case 0:
                            console.log("Saliendo...");
                            break;
                        default:
                            console.log(`-OPCIÓN NO VALIDA-`);
                            console.log("Presione enter para continuar");
                            entrada = prompt("");
                            break;
                    }

                } else {
                    console.log("No hay tareas cargadas");
                    console.log("Presione enter para continuar");
                    entrada = prompt("");
                }
                break;
            //aca va el buscar tarea
            case 2:
                console.clear();
                if (cantTareas > 0) {
                    entrada = prompt("Ingrese el título de la tarea a buscar: ");

                    while (entrada.length < 1) {
                        console.log("Titulo invalido o vacio, intentelo de nuevo");
                        entrada = prompt("Ingrese el titulo de la tarea (al menos 1 caracter):");
                    }

                    buscarConIndexOf(arrTareas, entrada);
                    console.log("Presione enter para continuar");
                    entrada = prompt("");

                } else {
                    console.log("No hay tareas cargadas");
                }
                break;
            //aca va el agregar tarea
            case 3:
                console.clear();
                cantTareas = agregarTarea(arrTareas, cantTareas);
                break;
            case 0:
                console.log("Hasta la proxima!");
                break;
            default:
                console.log("Opcion inválida, intente de nuevo");
                break;
        }

    }

}

//llamamos a la funcion principal
main();