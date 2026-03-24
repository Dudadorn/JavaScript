function exercicio6(){//6. Peça a duração de um evento em segundos.
//mostre este tempo em horas , minutos e segundos.

const segundos = Number(prompt("Digite a duração de um evento em segundos:"))

const horas = Math.floor(segundos / 60)
const minutos = Math.floor((segundos %3600) / 60)
const seg = segundos % 60 
 
console.log("horas", horas);
console.log("minutos", minutos);
console.log("segundos", seg);
alert("Horas:"+ horas +"\nMinutos:" +minutos+"\nSegundos:" + seg );
}
const buttonExercicio6 = document.getElementById("exercicio6")
buttonExercicio6.addEventListener('click', () => { exercicio6() })
// o carinha da escuta - addEventListener