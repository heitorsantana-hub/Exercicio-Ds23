function teste(){
    //Declarações de Variaveis
    let number = parseInt(document.getElementById('numero').value);
    let texto = "";

    //Verificação de numero nulo
    if(number === 0){
        texto = "Número é zero";
    }
    else{
        //Operador Ternário, se for verdadeiro retonar a primeira expressão e se for falso a segunda
        let paridade = (number % 2 ===0) ? "Par" : "Impar"; 
        let sinal = (number > 0) ? "Positivo" : "Negativo";
        texto = `Número: ${number} é ${paridade} e ${sinal}`;
    }
    //Enviar o textos ao HTML
    document.getElementById('texto').innerHTML = texto;
}