TypeScript

class Aluno {
    // Atributos da classe
    nome: string;
    idade: number;
    curso: string;

    // Construtor para inicializar os atributos ao criar um novo objeto
    constructor(nome: string, idade: number, curso: string) {
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
    }

    // Método que retorna a apresentação do aluno
    apresentar(): string {
        return `Olá, meu nome é ${this.nome} e eu faço o curso de ${this.curso}.`;
    }
}

// Exemplo de uso:
const novoAluno = new Aluno("Gabriel", 22, "Análise e Desenvolvimento de Sistemas");
console.log(novoAluno.apresentar());