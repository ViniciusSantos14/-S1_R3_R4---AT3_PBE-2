export class Endereco {
    #id;
    #cep;
    #idCliente;
    #uf;
    #cidade;
    #bairro;
    #logradouro;
    #numero;
    #complemento;

    constructor(cep, idCliente, uf, cidade, bairro, logradouro, numero, complemento, id) {
        this.cep = cep;
        this.idCliente = idCliente;
        this.uf = uf;
        this.cidade = cidade;
        this.bairro = bairro;
        this.logradouro = logradouro;
        this.numero = numero;
        this.complemento = complemento;
        this.id = id;
    }

    // GETTERS e SETTERS
    get id() { return this.#id; }
    set id(value) { this.#validarId(value); this.#id = value; }

    get cep() { return this.#cep; }
    set cep(value) { this.#validarCep(value); this.#cep = value; }

    get idCliente() { return this.#idCliente; }
    set idCliente(value) { this.#validarIdCliente(value); this.#idCliente = value; }

    get uf() { return this.#uf; }
    set uf(value) { this.#validarUf(value); this.#uf = value; }

    get cidade() { return this.#cidade; }
    set cidade(value) { this.#cidade = value; }

    get bairro() { return this.#bairro; }
    set bairro(value) { this.#bairro = value; }

    get logradouro() { return this.#logradouro; }
    set logradouro(value) { this.#validarLogradouro(value); this.#logradouro = value; }

    get numero() { return this.#numero; }
    set numero(value) { this.#validarNumero(value); this.#numero = value; }

    get complemento() { return this.#complemento; }
    set complemento(value) { this.#complemento = value; }

    // Validações
    #validarId(value) {
        if (value && value <= 0) throw new Error('ID inválido');
    }

    #validarIdCliente(value) {
        if (!value || value <= 0) throw new Error('Cliente inválido');
    }

    #validarCep(value) {
        if (!value || value.length < 8) throw new Error('CEP inválido');
    }

    #validarUf(value) {
        if (!value || value.length !== 2) throw new Error('UF deve ter 2 caracteres');
    }

    #validarLogradouro(value) {
        if (!value || value.length < 3) throw new Error('Logradouro inválido');
    }

    #validarNumero(value) {
        if (!value) throw new Error('Número obrigatório');
    }

    // Factory Methods
    static criar(dados) {
        return new Endereco(
            dados.cep,
            dados.idCliente,
            dados.uf,
            dados.cidade,
            dados.bairro,
            dados.logradouro,
            dados.numero,
            dados.complemento,
            null
        );
    }

    static alterar(dados, id) {
        return new Endereco(
            dados.cep,
            dados.idCliente,
            dados.uf,
            dados.cidade,
            dados.bairro,
            dados.logradouro,
            dados.numero,
            dados.complemento,
            id
        );
    }
}