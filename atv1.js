// // 1. Você está organizando a chamada de uma turma com os alunos ["Ana", "Bruno", "Carla", "Diego", "Elena"] para
// // conferir quem abre e quem fecha a lista. Crie uma função fnExibirChamada() que declare esse array e exiba no
// terminal o primeiro aluno, o último aluno usando .length e o total de estudantes cadastrados.

function fnExibirChamada() {
    let nomes = ["Ana", "Bruno", "Carla", "Diego", "Elena"]

    console.log("Primeiro aluno:", nomes[0]);
    console.log("Último aluno:", nomes[nomes.length - 1]);
    console.log("Total de estudantes:", nomes.length);

}

// }
// // Chama a função para rodar o código
// fnExibirChamada();


// //2. Durante o fechamento de um pedido online, o array ["Teclado Mecânico", "Mouse Gamer"] já contém dois itens e o 
// cliente resolveu incluir "Headset USB". Crie uma função fnAdicionarProduto(lista, novoItem) que adicione o novo 
// item ao final do array e mostre a lista atualizada no terminal. 

// function fnAdicionarProduto(novoItem) {

//  const itens = ["Teclado mecânico","Mouse Gamer"] 

//  itens.push(novoItem)

//  const atualArray = itens 

//  console.log(atualArray)


// }

// fnAdicionarProduto("Headset USB")

// feito

// 3. Na recepção de um posto de saúde, a fila normal está com ["Marcos", "Juliana", "Roberto"] e chega "Dona Clara 
// (Idosa)" com atendimento prioritário. Crie uma função fnEncaixarPrioridade(fila, nomePaciente) que coloque a 
// paciente prioritária na frente da fila e exiba a nova sequência.
let pacientes = ["Marcos", "Juliana", "Roberto"]

function fnEncaixarPrioridade(nomePaciente) {

    pacientes.unshift(nomePaciente)

    console.log(pacientes)

}

//feito


// 4. A partir da fila ["Dona Clara (Idosa)", "Marcos", "Juliana", "Roberto"], o consultório vai iniciar o atendimento da 
// manhã. Crie uma função fnChamarProximo(fila) que retire o primeiro nome da fila e exiba no terminal quem foi 
// chamado e quem continua aguardando. 

let atual = pacientes.shift()

function fnChamarProximo(fila) {

    if (fila == pacientes) {


        console.log(atual)


    }

}


//feito 

//5. Em um editor de texto simples, o usuário realizou as ações ["Escreveu título", "Aplicou negrito", "Inseriu tabela"] e 
// quer desfazer o que fez por último. Crie uma função fnDesfazerAcao(lista) que remova o último elemento do array e 
// mostre no terminal as ações restantes. 

let afazeres = ["Escreveu título", "Aplicou negrito", "Inseriu tabela"]

function fnDesfazerAcao(lista) {

    lista.pop(afazeres)
    console.log(afazeres)

}

// //6. O responsável pelo almoxarifado precisa conferir quantos itens existem no array ["Camiseta", "Calça", "Tênis", 
// "Boné"] antes de iniciar a contagem física. Crie uma função fnVerificarEstoque(lista) que exiba no terminal a 
// quantidade total de itens usando .length. 

let itens = ["Camiseta", "Calça", "Tênis", "Boné"]

function fnVerificarEstoque(lista) {

    console.log(lista.length)

}

fnVerificarEstoque(itens)


// //7. Na portaria de um evento, a lista oficial de convidados é ["Lucas", "Mariana", "Thiago", "Beatriz"] e duas pessoas 
// chegam perguntando se estão autorizadas: "Mariana" e "Rafael". Crie uma função fnEstaNaLista(lista, nome) que 
// verifique a presença de cada nome no array e exiba o resultado no terminal.

let nomes = ["Lucas", "Mariana", "Thiago", "Beatriz"]


function fnEstaNaLista() {

    if(nomes.includes("Mariana")){
        console.log("Mariana está na lista")
    
    } else {
        console.log("Mariana não está na lista")

    }

    if(nomes.includes("Rafael")){
        console.log(" Rafael não está na lista")
    
    } else{
        console.log(" Rafael está não lista")

    }


}

fnEstaNaLista()




cap8

//lista -> são os produtos (array)
//item -> produtos unitarios (aquilo que estou procuranddo )

let corredores = ["Arroz", "Feijão", "Açúcar", "Café", "Sal"]

function fnConsultarCorredor(lista, item) {
    console.log(lista.includes(item))

    if (lista.includes(item) == true) {
        let posicaoItem = lista.indexOf(item) + 1
        console.log(`O ${item} está no corredor ${posicaoItem}`)
    } else {
        console.log(`Produto ${item} não encontrado!`)
    }
}

fnConsultarCorredor(corredores, "Macarrão")
fnConsultarCorredor(corredores, "Café")


//indice é a posição que se encontras as fuções 

// 9. A tabela de preços base de um lanche está armazenada em [15.00, 25.00, 40.00] e o segundo item sofreu reajuste 
// para 28.50. Crie uma função fnAtualizarPreco(lista, indice, novoValor) que altere o valor na posição informada e 
// exiba o array modificado no terminal. 

let basePreco = [15.00, 25.00, 40.00]

function fnAtualizarPreco(lista, indice, novoValor) {
    if ((lista.length - 1) < indice) {
        console.log(`Produto não encontrado!`)
        return

    }

    lista[indice] = novoValor
    console.log(`Novos valores de preços ${lista}`)

}
fnAtualizarPreco(basePreco, 1, 28.50)
fnAtualizarPreco(basePreco, 2, 43.49)

//feito

// 10. Para montar o boletim inicial de um estudante com as notas 8.0, 7.5 e 9.0, você precisa agrupar esses valores em 
// uma única estrutura. Crie uma função fnCriarBoletim(nota1, nota2, nota3) que armazene as três notas em um array e 
// o exiba ou retorne para conferência. 


function fnCriarBoletim(nota1, nota2, nota3){

    let notas =[nota1,nota2,nota3]
    console.log(notas)


}

fnCriarBoletim(8.0,7.5,9.0)

//feito