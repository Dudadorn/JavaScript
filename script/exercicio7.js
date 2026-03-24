function exercicio7() { //7. peça uma distância rm quilômetros
    //e converta para metros e centímetros
    const km = number(prompt("Digite a dístancia em quilômetros:"));
    const metros = km *1000;
    const centimetros = km * 100000;

    alert("metros:" + metros + "\nCentimetros:" + centimetros )
 }

const buttonExercicio7 = document.getElementById("exercicio7")
buttonExercicio7.addEventListener('click', () => { exercicio7() })