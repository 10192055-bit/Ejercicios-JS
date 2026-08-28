// ejercicio 1 número par o impar
let mun = 3
if ( mun % 2 == 0){
    console.log("Número par");
} else{
    console.log("Número impar");
}


// ejercicio 2 mayor de edad
let num = 19
if (num >= 18){
    console.log("Puedes votar")
} else if (num < 18){
    console.log("Aun no puedes votar")
}




// ejercicio 3 clasificacion de notas
console.log("Clasificador de notas: ")
let nu = 9
if(nu >=9){
    console.log("Exelente")
}    
if (nu <= 5){
    console.log("Reprobado")
}
else if (nu >= 6){
    console.log("Aprobado")
} 

// ejercicio 4 Descuento según monto

let mo = 10050
if (mo >= 10000) {
const des = (mo * 0.2);
const de = ( mo - des);
console.log("Aplica un 20% de descuento: " + de);
}  else if (mo >= 5000) {
    const dis = (mo * 0.1)
    const di = (mo - dis)
    console.log("Aplica un 10% de descuento: " + di)
} else if (mo < 5000){
    console.log("No aplica descuento")
}
