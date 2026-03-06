import { editora } from "../models/Editora.js";

class EditoraController {
    static async listarEditoras(req, res) {
        try {
            const listaEditoras = await editora.find({});
            res.status(200).json(listaEditoras);
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha na requisição` });
        }
    };

    static async listarEditoraPorId(req, res) {
        try {
            const id = req.params.id;
            const buscarEditora = await editora.findById(id);
            res.status(200).json(buscarEditora);
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao buscar editora` });
        }
    };

    static async cadastrarEditora(req, res) {
        try {
            const novaEditora = await editora.create(req.body);
            res.status(201).json({message: "editora criada com sucesso", editora: novaEditora});
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao cadastrar editora` });
        }
    };

    static async atualizarEditora(req, res) {
        try {
            const id = req.params.id;
            await editora.findByIdAndUpdate(id, req.body);
            res.status(200).json({ message: "editora atualizada com sucesso" });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao atualizar editora` });
        }
    };

    static async deletarEditora(req, res) {
        try {
            const id = req.params.id;
            await editora.findByIdAndDelete(id);
            res.status(200).json({ message: "editora deletada com sucesso" });
        } catch (error) {
            res.status(500).json({ message: `${error.message} - falha ao deletar editora` });
        }
    };
};

export default EditoraController;