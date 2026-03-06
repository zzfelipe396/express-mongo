import livro from "../models/Livro.js";
import { autor } from "../models/Autor.js";
import { editora } from "../models/Editora.js";

class LivroController {
    static async listarLivros(req, res) {
        try {
            const listaLivros = await livro.find({});
            res.status(200).json(listaLivros);
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    };

    static async listarLivroPorId(req, res) {
        try {
            const id = req.params.id;
            const buscarLivro = await livro.findById(id);
            res.status(200).json(buscarLivro);
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao buscar livro` });
        }
    };

    static async cadastrarLivro(req, res) {
        const novoLivro = req.body;
        try {
            const autorEncontrado = await autor.findOne({ nome: novoLivro.autor });
            const editoraEncontrada = await editora.findOne({ nome: novoLivro.editora });

            if (!autorEncontrado) {
                return res.status(404).json({ message: "Autor não encontrado" });
            }

            if (!editoraEncontrada) {
                return res.status(404).json({ message: "Editora não encontrada" });
            }

            const livroCompleto = { ...novoLivro, autor: { ...autorEncontrado._doc }, 
            editora: { ...editoraEncontrada._doc }};

            const livroCriado = await livro.create(livroCompleto);
            res.status(201).json({message: "criado com sucesso", livro: livroCriado });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao cadastrar livro` });
        }
    };

    static async atualizarLivro(req, res) {
        try {
            const id = req.params.id;
            await livro.findByIdAndUpdate(id, req.body);
            res.status(200).json({ message: "livro atualizado com sucesso" });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao atualizar livro` });
        }
    };

    static async deletarLivro(req, res) {
        try {
            const id = req.params.id;
            await livro.findByIdAndDelete(id);
            res.status(200).json({ message: "livro deletado com sucesso" });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao deletar livro` });
        }
    };
    
    static async listarLivrosPorFiltro(req, res) {
        const { editora, autor } = req.query;
        const busca = {};

        if (editora) busca["editora.nome"] = editora;
        if (autor) busca["autor.nome"] = autor;

        try {
            const livrosEncontrados = await livro.find(busca);
            res.status(200).json(livrosEncontrados);
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na busca` });
        }
    };
};

export default LivroController;