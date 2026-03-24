 function exercicio2() {
    alert("teste exercicio2")
    const ValorHora = Number(prompt("Digite o valor  da hora:"))
    const HorasTrabalhadas = Number(prompt("Digite as horas trabalhadas"))


    const resultado = ValorHora * HorasTrabalhadas

    alert("Seu salario é:" + resultado)
}

const buttonExercicio2 = document.getElementById("exercicio2")
buttonExercicio2.addEventListener('click', () => { exercicio2() })
// o carinha da escuta - addEventListener