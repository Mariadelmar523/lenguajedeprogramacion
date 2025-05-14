var n1 // Ambito global
let n2 // Ambito de bloque
let n4 // Undefined
let nombre = null
const PI =3.1416
console.log(n1+n2)
console.log(PI)
console.log(n4)
console.log(nombre)
if (n1>n2 && n2==20) {
    let n3 = 10;
    console.log(n3);
}
console.log(n1+n2)
// comparacion de operadores
console.log(""==0) //true
console.log(""===0) //false, comparacion estricta de valor y tipo
console.log('1'==1) //true
// operadores monarios
console.log(n1++) 
console.log(++n1)