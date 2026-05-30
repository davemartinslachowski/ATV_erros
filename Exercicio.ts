class CadastroError extends Error{
    constructor(erros){
        super("erro")
        this.erros = erros
    }
}



function validarCadastro(dados){

 let erros = []


if(dados.nome == "" || !dados.nome || dados.nome.length < 3){
    erros.push("nome")
}


if(dados.email == ""  || !dados.email.includes("@")){
    erros.push("email")
}


if(dados.senha == ""  || dados.senha.length < 6){
    erros.push("senha")
}

if(dados.idade < 18 || !dados.idade){
    erros.push("idade")
}

if(erros.length > 0){
    throw new CadastroError(erros)
}



return true

}
 

function processarCadastro(dados){


try{

validarCadastro(dados)


return{
    sucesso:true,
    dados:dados
}

}catch(erro){

return{
    sucesso:false,
    erros:erro.erros
}

}

}


console.log(processarCadastro({
nome:"Davi Martins",
email:"davi@gmail.com",
senha:"12345",
idade:20
}))


console.log(processarCadastro({
nome:"Da",
email:"email-invalido",
senha:"123",
idade:16
}))