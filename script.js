//VARIAVEL DE CONTOLE DO LOOP PRINCIPAL
let condicao = true;
//ARMAZENA OS DADOS DO USUARI CADASTRADO
let usuario = {
    nome: "",  //NOME DO USUARIO
    senha: ""  //SENHA DO USUARIO
}
//ENQUANTO A CONDICAO FOR VERDADEIRA O SISTEMA CONTINUA RODANDO
while (condicao) {
    //EXIBE UM MENU DE OPCAO PRO USUARIO ESCOLHER
    let resposta = prompt(
        "Bem-vindo ao nosso sistema!\n" +
        "Escolha uma opcao:\n" +
        "1-Cadastrar\n" +
        "2-Entrar\n" +
        "3-Sair"
    )
}
//SE A RESPOSTA FOR CADASTRAR OU 1 ELE ENTRA NA OPCAO
if (resposta == "cadastrar" || resposta == "1") {
    let nomePrompt = prompt("Digite um nome bem legal: ") //PEDE O NOME
    if (nomePrompt != "") { //VERIFICA SE O NOME NAO ESTA VAZIO
        usuario.nome = nomePrompt //SALVA O NOME DO USUARIO
        usuario.senha = senhaPrompt
        alert("Seja bem vindo ao nosso sistema " + usuario.nome)
    } else {
        alert("Digite alguma coisa n prompt!!") // CASO O USUARIO NAO DIGITE NADA 
    }

}
//SE A RESPOSTA FOR ENTRAR OU 2 ELE ENTRA NA OPCAO  
else if (resposta == "entrar" || resposta == 2) {
    let nomePrompt = prompt("Digite seu nome de usuario: ")
    if (nomePrompt == usuario.nome) { //VERIFICA SE O NOME EXISTE 
        let senhaPrompt = prompt("Digite sua senha: ")
        if (senhaPrompt == usuario.senha) // CONFERE SE A SENHA ESTA CORRETA
    }else {
        alert("Nome de usuario nao encontrado em nosso banco!!")
    }
}
// SE A RESPOSTA  FOR SAIR OU 3 
else if (resposta == "sair || resposta == 3") {
    alert("Ate logo!!")
    condicao = false // FAZ O LOOP PRA ENCERRAR O SISTEMA 
}
else {
    // CASO O USUARIO DIGITE ALGO INVALIDO 
    alert("Digite alguma das opcoes presentes no sistema!!")
}