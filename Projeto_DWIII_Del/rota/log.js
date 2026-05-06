import express from 'express';
import fs from 'fs/promises';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const log = await fs.readFile('./data/log.txt', 'utf-8');
        res.send(log);
    } catch {
        res.status(500).send('Erro ao ler log');
    }
});

export default router;