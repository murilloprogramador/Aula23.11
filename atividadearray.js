//  1. nome de 5 colegas
 let nomes =["Oliver","João","Ketly","Guilherme","Ricardo"]

console.log(nomes)
// 2 .adicione no final desta lista +1 colega let nomes = ["Oliver","João","Ketly","Guilherme","Ricardo"]

nomes.push("Rayssa")
console.log(nomes)

//3 .  let nomes = ["Olivier","João","Ketly","Guilherme","Ricardo"]

nomes.push("Nicolas")
 console.log(nomes )

 nomes.unshift("Brizola")
 console.log(nomes)


//4 adiconar entra 2 a 5 nomes   e selecione o 4° nome

nomes.push("João Pedro","Ana","Hiago","Calebe","Ro")
console.log(nomes)

console.log(nomes[4])


let pets = nomes.shift()
console.log(nomes)

console.log(pets , "é um pet")