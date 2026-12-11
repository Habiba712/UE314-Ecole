import { Classe } from '../models/index.js';

export const getAllClasses = async (req, res) => {
    try {
        const classes = await Classe.findAll();
        res.status(200).json(classes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getClasseById = async (req, res) => {
    try {
        const classe = await Classe.findByPk(req.params.id);

        if (!classe) {
            return res.status(404).json({ message: 'Classe not found' });
        }

        res.status(200).json(classe);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createClasse = async (req, res) => {
    try {
        const { nom, niveau } = req.body;

        if (!nom || !niveau) {
            return res.status(400).json({ message: 'Nom and niveau are required' });
        }

        const classe = await Classe.create({ nom, niveau });

        res.status(201).json(classe);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateClasse = async (req, res) => {
    try {
        const classe = await Classe.findByPk(req.params.id);

        if (!classe) {
            return res.status(404).json({ message: 'Classe not found' });
        }

        const { nom, niveau } = req.body;

        if (!nom || !niveau) {
            return res.status(400).json({ message: 'Nom and niveau are required' });
        }

        await classe.update({ nom, niveau });

        res.status(200).json(classe);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteClasse = async (req, res) => {
    try {
        const classe = await Classe.findByPk(req.params.id);

        if (!classe) {
            return res.status(404).json({ message: 'Classe not found' });
        }

        await classe.destroy();

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};