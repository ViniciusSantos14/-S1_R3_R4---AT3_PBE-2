import axios from "axios";

const clienteController = {
    criar: async (req, res) => {
        try {
            const { nome, cpf, telefone, cep, numero, complemento} = req.body;
            const cepRegex = /^[0-9]{8}$/;
            if (!cepRegex.test(cep)){
                return res.status(400).json({ message: 'Verifique o cep informado'});
            }

            const respApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`)
            if(respApi.data.erro){
                throw new Error('Erro ao consumir o cep na API');
            }
            console.log(respApi.data)

        
    res.status(201).json({ message: 'Usuário criado com sucesso' });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Ocorreu um erro no servidor',
                errorMessage: error.message })
            }
  
        },

}
export default clienteController;

