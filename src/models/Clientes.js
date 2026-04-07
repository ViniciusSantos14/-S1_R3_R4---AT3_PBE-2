export class Cliente {
    #id;
    #nome;
    #cpf;
    #dataCad;

    constructor(pNome, pCpf, pId) {
        this.nome = pNome;
        this.cpf = pCpf;
        this.id = pId;
    }

    
    get id() {
        return this.#id;
    }

    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get nome() {
        return this.#nome;
    }

    set nome(value) {
        this.#validarNome(value);
        this.#nome = value;
    }

    get cpf() {
        return this.#cpf;
    }

    set cpf(value) {
        this.#validarCpf(value);
        this.#cpf = value;
    }


    #validarId(value) {
        if (value && value <= 0) {
            throw new Error('ID inválido');
        }
    }

    #validarNome(value) {
        if (!value || value.trim().length < 3 || value.trim().length > 50) {
            throw new Error('Nome deve ter entre 3 e 50 caracteres');
        }
    }

    #validarCpf(value) {
        if (!value || value.length !== 11) {
            throw new Error('CPF deve conter 11 caracteres');
        }
    }


    static criar(dados) {
        return new Cliente(dados.nome, dados.cpf, null);
    }

    static alterar(dados, id) {
        return new Cliente(dados.nome, dados.cpf, id);
    }
}