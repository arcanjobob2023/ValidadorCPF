function validarCPF() {

    let cpf = document.getElementById("cpf").value;
    const resultado = document.getElementById("resultado");

    cpf = cpf.replace(/[^\d]+/g,'');

    if(cpf.length !== 11){
        resultado.innerHTML = "CPF inválido";
        resultado.style.color = "red";
        return;
    }

    if (/^(\d)\1+$/.test(cpf)) {
        resultado.innerHTML = "CPF inválido";
        resultado.style.color = "red";
        return;
    }

    let soma = 0;
    let resto;

    for (let i = 1; i <= 9; i++){
        soma += parseInt(cpf.substring(i-1, i)) * (11 - i);
    }

    resto = (soma * 10) % 11;

    if(resto === 10 || resto === 11){
        resto = 0;
    }

    if(resto !== parseInt(cpf.substring(9, 10))){
        resultado.innerHTML = "CPF inválido";
        resultado.style.color = "red";
        return;
    }

    soma = 0;

    for (let i = 1; i <= 10; i++){
        soma += parseInt(cpf.substring(i-1, i)) * (12 - i);
    }

    resto = (soma * 10) % 11;

    if(resto === 10 || resto === 11){
        resto = 0;
    }

    if(resto !== parseInt(cpf.substring(10, 11))){
        resultado.innerHTML = "CPF inválido";
        resultado.style.color = "red";
        return;
    }

    resultado.innerHTML = "CPF válido";
    resultado.style.color = "green";
}