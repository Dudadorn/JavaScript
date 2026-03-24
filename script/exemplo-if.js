const nota1 = Number(prompt("Digite a primeira nota"))
const nota2 = Number(prompt("Digite a segunda nota"))
const nota3 = Number(prompt("Digite a terceira nota"))

const media = (nota1 + nota2 + nota3) / 3
console.log(media)
// ele esta no f12 na aba console 

if (media  < 3) {
    alert("Horrivel")
} else if (media >= 3 && media < 7) {
    alert("Da para melhorar")
} else if (media <= 10) {
    alert("Exelente")
} else {
    alert("Essa nota nao existe")
}