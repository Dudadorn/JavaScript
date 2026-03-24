function exercicio1() {
     const nota1 = Number(prompt("Digite a primeira nota"))
     const nota2 = Number(prompt("Digite a segunda nota"))
     const nota3 = Number(prompt("Digite a terceira nota"))

const media = (nota1 + nota2 + nota3) / 3
console.log(media)
// ele esta no f12 na aba console 

if (media >= 7) {
    alert("aprovado")
} else if (media >= 5 && media < 7) {
    alert("recuperação")
} else if (media < 5) {
    alert("Reprovada")
} else {
    alert("Essa nota nao existe")
}
}
const buttonExercicio1 = document.getElementById("exercicio1")
buttonExercicio1.addEventListener('click', () => { exercicio1() })


function exercicio2() {
     const sexo = Number(prompt("Digite H para homem, M para mulher:"))
     const altura = Number(prompt("Digite a altura da pessoa:"))
     const resultado = Number(prompt(sexo + altura))

if (sexo === H) {
    const resultado = (peso = (72.7 * altura) - 58)
} else { (sexo ===  M )
   const resultado = ( peso =(62.1 * altura) - 44.7)
} alert(("Peso ideal:") + peso);
}

const buttonExercicio2 = document.getElementById("exercicio2")
buttonExercicio2.addEventListener('click', () => { exercicio2() })