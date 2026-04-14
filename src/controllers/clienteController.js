import axios from "axios";
import clienteRepository from "../repositories/clienteRepositories.js";

const clienteController = {

    criar: async (req, res) => {
        try {
            const { nome, cpf, telefone, cep, numero, complemento } = req.body;


            const respApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
            if (respApi.data.erro) {
                throw new Error("Erro ao buscar CEP");
            }

            const endereco = {
                cep,
                logradouro: respApi.data.logradouro,
                bairro: respApi.data.bairro,
                cidade: respApi.data.localidade,
                uf: respApi.data.uf,
                numero,
                complemento
            };

            const cliente = { nome, cpf };
            const tel = { numero: telefone };

            await clienteRepository.criar(cliente, tel, endereco);

            res.status(201).json({ message: "Cliente criado com sucesso" });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    listar: async (req, res) => {
        try {
            const clientes = await clienteRepository.selecionar();
            res.status(200).json(clientes);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    atualizar: async (req, res) => {
        try {
            const { id } = req.params;
            const { nome, cpf } = req.body;

            const cliente = { id, nome, cpf };

            await clienteRepository.editar(cliente);

            res.status(200).json({ message: "Cliente atualizado com sucesso" });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    deletar: async (req, res) => {
        try {
            const { id } = req.params;

            await clienteRepository.deletar(id);

            res.status(200).json({ message: "Cliente deletado com sucesso" });

        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
};

export default clienteController;