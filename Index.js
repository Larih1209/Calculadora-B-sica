
function somar(){

     // Pegando os valores do HTML e convertendo para Number no JS
 const n1 = Number(document.getElementById("num1").value);
 const n2 = Number(document.getElementById("num2").value);

    // Somando os valores
    const soma = n1 + n2;

    //Colocando o resultado no HTML
    document.getElementById("Resultado").textContent = "O resultado da soma é: " + soma;
}
function subtrair(){

     // Pegando os valores do HTML e convertendo para Number no JS
 const n1 = Number(document.getElementById("num1").value);
 const n2 = Number(document.getElementById("num2").value);

 // subtraindo os valores
 const subtracao = n1 - n2;

 //Colocando o resultado no HTML
 document.getElementById("Resultado").textContent = "O resultado da subtração é: " + subtracao;

}

function multiplicar(){

    // Pegando os valores do HTML e convertendo para Number no JS
const n1 = Number(document.getElementById("num1").value);
const n2 = Number(document.getElementById("num2").value);

// subtraindo os valores
const Multiplicacao = n1 * n2;

//Colocando o resultado no HTML
document.getElementById("Resultado").textContent = "O resultado da multiplicação é: " + Multiplicacao;

}

function dividir(){

    // Pegando os valores do HTML e convertendo para Number no JS
const n1 = Number(document.getElementById("num1").value);
const n2 = Number(document.getElementById("num2").value);

// subtraindo os valores
const divisao = n1 / n2;

//Colocando o resultado no HTML
document.getElementById("Resultado").textContent = "O resultado da divisão é: " + divisao;

}