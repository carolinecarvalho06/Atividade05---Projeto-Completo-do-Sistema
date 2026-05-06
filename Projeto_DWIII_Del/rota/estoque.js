import express from 'express';
import fs from 'fs/promises';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const data = await fs.readFile('./data/estoque.json', 'utf-8');
        res.json(JSON.parse(data));
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao ler estoque' });
    }
});

export default router;