const tela = require('readline-sync')
const { titulo } = require("./utils.ts")
const { addAluno, listarAlunos } = require('./data.ts')

//responsável pela tela de cadastros

function telaCadastro() {
	titulo("CADASTRO DE ALUNO")
	const nomeAluno:string = tela.question("Nome do aluno: ")
	const dataNascimento:string = tela.question("Data de nascimento: ")
	const contato:string = tela.question("Número de telefone: ")
	
	//chama o metodo de colocar alunos no array
	
	addAluno(nomeAluno, dataNascimento, contato)
}

//responsável em carregar os alunos cadastrados 

function telaListarAlunos() {
	titulo("Listar alunos")
	listarAlunos()
}

export = { telaCadastro, telaListarAlunos }
