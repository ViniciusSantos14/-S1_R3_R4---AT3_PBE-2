export class Telefone {
    #id;
    #idCliente;
    #telefone;

    constructor(idCliente, telefone, id) {
        this.idCliente = idCliente;
        this.telefone = telefone;
        this.id = id;
    }

    // GETTERS e SETTERS
    get id() {
        return this.#id;
    }

    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get idCliente() {
        return this.#idCliente;
    }

    set idCliente(value) {
        this.#validarIdCliente(value);
        this.#idCliente = value;
    }

    get telefone() {
        return this.#telefone;
    }

    set telefone(value) {
        this.#validarTelefone(value);
        this.#telefone = value;
    }

    // Validações
    #validarId(value) {
        if (value && value <= 0) {
            throw new Error('ID inválido');
        }
    }

    #validarIdCliente(value) {
        if (!value || value <= 0) {
            throw new Error('Cliente inválido');
        }
    }

    #validarTelefone(value) {
        if (!value || value.length < 10 || value.length > 11) {
            throw new Error('Telefone deve ter 10 ou 11 dígitos');
        }
    }

    // Factory Methods
    static criar(dados) {
        return new Telefone(
            dados.idCliente,
            dados.telefone,
            null
        );
    }

    static alterar(dados, id) {
        return new Telefone(
            dados.idCliente,
            dados.telefone,
            id
        );
    }
}