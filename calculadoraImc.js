function calcularIMC() {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    const resultado = document.getElementById("resultado");
    const pClassificacao = document.getElementById("classificacao");

    const IMC = peso / (altura * altura);
    resultado.textContent = "Seu IMC é: " + IMC.toFixed(2);

    let classificacao = "";

    if (IMC < 18.5) {
        classificacao = "Abaixo do peso";
    }
    else if (IMC < 25) {
        classificacao = "Peso normal";
    }
    else {
        classificacao = "Acima do peso";
    }
    pClassificacao.textContent = "Classificação: " + classificacao;

}
