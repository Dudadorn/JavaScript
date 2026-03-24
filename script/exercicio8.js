    function exercicio8() { //peça um número inteiro e 
      //  mostre a tabuada dele ( do 0 até o 10).

      const numero = Number(prompt("Digite um número inteiro:"));
      let resultado = "";
      for (let i =0; i <=10; i++) {resultado += numero + "x" + i + "=" + ( numero * 1) + "\n"}
alert(resultado)


    }
    const buttonExercicio8 = document.getElementById("exercicio8")
buttonExercicio8.addEventListener('click', () => { exercicio8() })