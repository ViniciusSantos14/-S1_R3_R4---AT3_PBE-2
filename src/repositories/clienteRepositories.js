import { connection } from "../configs/Database.js";

const clienteRepository = {

    criar: async (cliente, telefone, endereco) => {

        // INSERT cliente
        const sqlCli = 'INSERT INTO clientes (nome, cpf) VALUES (?, ?)';
        const valuesCli = [cliente.nome, cliente.cpf];
        const [rowsCli] = await connection.execute(sqlCli, valuesCli);

        const idCliente = rowsCli.insertId;

        // INSERT telefone 
        const sqlTel = 'INSERT INTO telefones (idCliente, telefone) VALUES (?, ?)';
        const valuesTel = [idCliente, telefone.numero];
        await connection.execute(sqlTel, valuesTel);

        // INSERT endereço
        const sqlEnd = `
            INSERT INTO enderecos 
            (idCliente, logradouro, cep, numero, complemento, bairro, cidade, UF)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        const valuesEnd = [
            idCliente,
            endereco.logradouro,
            endereco.cep,
            endereco.numero,
            endereco.complemento,
            endereco.bairro,
            endereco.cidade,
            endereco.uf
        ];

        await connection.execute(sqlEnd, valuesEnd);
    },

    editar: async (cliente) => {
        const sqlEd = 'UPDATE clientes SET nome = ?, cpf = ? WHERE id = ?';
        const valuesEd = [cliente.nome, cliente.cpf, cliente.id];
        const [rowsEd] = await connection.execute(sqlEd, valuesEd);
        return rowsEd;
    },

    deletar: async (id) => {
        await connection.execute('DELETE FROM telefones WHERE idCliente = ?', [id]);
        await connection.execute('DELETE FROM enderecos WHERE idCliente = ?', [id]);

        const [rowsDel] = await connection.execute(
            'DELETE FROM clientes WHERE id = ?',
            [id]
        );

        return rowsDel;
    },

    selecionar: async () => {
        const sqlSel = `
            SELECT 
                c.id, c.nome, c.cpf, c.dataCad,
                t.telefone,
                e.cep, e.UF, e.cidade, e.bairro, e.logradouro, e.numero, e.complemento
            FROM clientes c
            LEFT JOIN telefones t ON t.idCliente = c.id
            LEFT JOIN enderecos e ON e.idCliente = c.id
        `;

        const [rowsSel] = await connection.execute(sqlSel);
        return rowsSel;
    }
};

export default clienteRepository;