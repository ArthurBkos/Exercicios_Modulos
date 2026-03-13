function mostrarCPF(cpf){

    let i = 0
    let resultado = ""
    while(i < cpf.length){
        resultado += cpf[i] + " "
        i++
    }

    console.log("CPF digitado:")
    console.log(resultado)

}

export { mostrarCPF }