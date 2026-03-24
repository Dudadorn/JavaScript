     function exercicio3(){// 3. Peça o pesso de 5 pessoas e calcule
    // a média desses pesos. Mostre o resultado 

    // Entrada
    const peso1 = Number(prompt("Digite o peso da pessoa 1:"))
    const peso2 = Number(prompt("Digite o peso da pessoa 2:"))
    const peso3 = Number(prompt("Digite o peso da pessoa 3:"))
    const peso4 = Number(prompt("Digite o peso da pessoa 4:"))
    const peso5 = Number(prompt("Digite o peso da pessoa 5:"))

    // Processamento
    // calculo da media 
    const resultado = (peso1 + peso2 + peso3 + peso4 + peso5) / 5  

    //saída
    alert("A média dos pesos informados é "+resultado)}
const buttonExercicio3 = document.getElementById("exercicio3")
buttonExercicio3.addEventListener('click', () => { exercicio3s() })
// o carinha da escuta - addEventListener