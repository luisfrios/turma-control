const tela = require('readline-sync')
const {alunos} = require('./cadastro_aluno.ts')

function listar() {
        for(let i = 0; i <= alunos.length; i++) {
        console.log(`${i + 1}. ${alunos[i]}`)
        }
}

export = { listar }
