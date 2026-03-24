        function exercicio4() {//4. Peça uma temperatura em graus Celsius e converta   
//para Fahrenheit usando a fórmula: F= (9 * C + 160) / 5

// Entrada
const grausCelsius = Number(prompt("Digite uma temperatura em Graus celsius:"))

// Processamento 
//convertimento para Fahrenheit 
const resultado =  F = (9* grausCelsius + 160 ) / 5 

// saída 
alert(" O resultado em Fehrenheit é"+ resultado)
}

const buttonExercicio4 = document.getElementById("exercicio4")
buttonExercicio4.addEventListener('click', () => { exercicio4() })
// o carinha da escuta - addEventListener