const tela = require('readline-sync')

let alunos:string[] = []


function telaCadastro() {
	const nomeAluno:string = tela.question("Nome do aluno: ")
	const dataNascimento:string = tela.question("Data de nascimento: ")
	const contato:string = tela.question("Número de telefone: ")

	const aluno = `${nomeAluno} | ${dataNascimento} | ${contato}`

	alunos.push(aluno)

	console.log(alunos)
}

export = { telaCadastro, alunos }
