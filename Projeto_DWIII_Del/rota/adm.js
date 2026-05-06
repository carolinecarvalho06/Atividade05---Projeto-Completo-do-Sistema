import express from 'express';
import fs from 'fs';

const router = express.Router();

router.get('/', (req, res) => {
    const arquivos = ['cli.js', 'leitor.js', 'httpValidacao.js'];

    const status = arquivos.map(arq => ({
        arquivo: arq,
        existe: fs.existsSync(arq)
    }));

    res.json({
        status: status,
        mensagem: "Verificação do sistema concluída"
    });
});

export default router;