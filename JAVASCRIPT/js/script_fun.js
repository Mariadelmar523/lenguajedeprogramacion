//Funcion no recibe y no retorna valores
function mensaje(){
    console.log('Bienvenido a las funciones JS')
}
mensaje()

//Funcion que no recibe parametros, pero si retorna un valor
function suma(){
    let n1 = 10
    let n2 = 20
    return n1+n2
}
console.log(suma())

//Funcion que reciba parametros que a la vez retorne un valor
function producto(a,b){
    return a*b
}
console.log(producto(3,4))

//Funciones anonimas
const potencia = function (a,b){
    return a**b
}
console.log(potencia(2,3))

/*const miFuncion = function("a","b","return a*b")
let x = miFuncion(4,3)
console.log(x)*/

//Funciones de Auto invocacion
(function (){
    let x = "funcion de auto invocacion"
})();

// Funciones flecha
const prod = (a,b)=>a*b
console.log(prod(5,5))

