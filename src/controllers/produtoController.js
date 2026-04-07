import { Produto } from "../models/Produto.js";
import produtoRepository from "../repositories/produtoRepositories.js";

const produtoController = {

    criar: async (req, res) => {
        try {
            const { idCategoria, nome, valor } = req.body;

            const caminhoImagem = req.file?.path;


            if (!caminhoImagem) {
                return res.status(400).json({
                    message: "Imagem é obrigatória"
                });
            }

            const produto = Produto.criar({
                idCategoria,
                nome,
                valor,
                caminhoImagem
            });

            const result = await produtoRepository.criar(produto);

            res.status(201).json({ result });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Erro no servidor',
                errorMessage: error.message
            });
        }
    },

    editar: async (req, res) => {
        try {
            const id = Number(req.query.id);
            const { idCategoria, nome, valor } = req.body;

            const caminhoImagem = req.file?.path;

            if (!caminhoImagem) {
                return res.status(400).json({
                    message: "Imagem é obrigatória"
                });
            }

            const produto = Produto.alterar({
                idCategoria,
                nome,
                valor,
                caminhoImagem
            }, id);

            const result = await produtoRepository.editar(produto);

            res.status(201).json({ result });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Erro no servidor',
                errorMessage: error.message
            });
        }
    },

    deletar: async (req, res) => {
        try {
            const id = req.params.id;

            const result = await produtoRepository.deletar(id);

            res.status(201).json({ result });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Erro no servidor',
                errorMessage: error.message
            });
        }
    },

    selecionar: async (req, res) => {
        try {
            const result = await produtoRepository.selecionar();

            res.status(200).json({ result });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Erro no servidor',
                errorMessage: error.message
            });
        }
    }
};

export default produtoController;