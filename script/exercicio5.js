function exercicio5() {//5. Peça uma distância em milhas e converta 
//para quilômetros. (Dica: 1 milha = 1.60934 km)

// Entrada
const distanciaMilhas = Number(prompt("Digite uma distância em milhas:"))

// Processamento 
// convertimento para quilômetros 
const resultado = distanciaMilhas * 1.60934

// Saída 
alert("O resultado em quilômetros é:"+ resultado )
}
const buttonExercicio5 = document.getElementById("exercicio5")
buttonExercicio5.addEventListener('click', () => { exercicio5s() })
// o carinha da escuta - addEventListener