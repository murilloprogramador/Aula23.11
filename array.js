//[] -> significa umarray 
// os valores são sepradais por ( ,vírgula)
let nomes = ["Isa","Victor","Pedro","Geovana"]

console.log(nomes)
console.log(nomes[2]) // consulta de posição (obs, a contagem de array em zero)

nomes[4] = "Calebe"

console.log(nomes)


console.log(nomes)

console.log(nomes.leght) // conta quantas informações eu tenho meu array 

nomes [nomes.length] = "Geovana"

console.log(nomes)

nomes.push("Nicolas") //push adiciona maus um valor ao final do array 
console.log(nomes)
nomes.unshift("Ro") //adicona um valor no Começo do array 
console.log(nomes)

// remover valores 
//.pop remove o ultimo valopr do array 
//.shift
//nomes.pop()
// se eu quiser extrait a informação eu posso colocar dentro de uma variavel
let primeiroNome = nomes.pop()
console.log(nomes)
nomes.shift()
console.log(nomes)

//e se eu precisar validar que uma informação existe em um array ?
console.log(nomes.includes("Murillo"))

//e se eu precisar percorrer o array todo ?
//"=>" arrow function usado para definir uma função anonima 
// () => {} declaração de função anonima 

nomes.forEach((linha,contador)=>{
    console.log(" O nome registrado é:" + linha)

})

