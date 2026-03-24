 function buttonExercicio1() {
    alert("teste exercicio1")
    const numero1 = Number(prompt("Digite um numero:"))
    const numero2 = Number(prompt("Digite um segundo numero"))


    const resultado = numero1 + numero2

    alert("a soma desses dois numeros são:" + resultado)
}

const buttonExercicio1 = document.getElementById("exercicio1")
buttonExercicio1.addEventListener('click', () => { exercicio1() })
// o carinha da escuta - addEventListener function exercicio2() {
    