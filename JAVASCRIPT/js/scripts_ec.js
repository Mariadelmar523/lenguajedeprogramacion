//Ha un saludo de "buen día" si la hora es menor que 18:00 horas.

let hora=prompt("Ingrese la hora del día")
if (hora<=12) {
    console.log("Good day")
} else if(hota>12 && hora<18){
    console.log("Good afternooon")
} else {
    console.log("Goog night")
}

// Ingresar un numero entre 1 y 7, devolver el dia correspondiente de la semana

let dia = parseInt(prompt("Ingrese un dia de la semana [1-7]"))
let dia_literal
switch (dia) {
    case 1:
        dia_literal = "lunes"
        break;
    case 2:
        dia_literal = "martes"
        break;
    case 3:
        dia_literal = "miercoles"
        break;
    case 4:
        dia_literal = "jueves"
        break;
    case 5:
        dia_literal = "viernes"
        break;
    case 6:
        dia_literal = "sabado"
        break;
    case 7:
        dia_literal = "domingo"
        break;
    default:
        dia_literal = "El numero esta fuera de rango"
        break;
}
console.log("señor usuario, hoy es el dia",dia_literal)