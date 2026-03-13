
function  operadoreslogicos(idade, convite){

    // operador lógico && 
    // A pessoa precisa ter 18 anos ou mais E ter convite
    if(idade >= 18 && convite === "sim"){
        console.log("Entrada permitida")
    } else {
        // caso uma das condições não seja verdadeira
        console.log("Entrada negada")
    }

}


export { operadoreslogicos }