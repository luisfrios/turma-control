let alunos:string[] = []
let notas:string[] = []

function addAluno(nome:string, dataNascimento:string, telefone:string) {
	const id = alunos.length + 1
	alunos.push(`${id};${nome};${dataNascimento};${telefone}`)
}

function addNotas(idAluno:string, nota1:number, nota2:number, nota3:number)

export = { addAluno, addNota }

