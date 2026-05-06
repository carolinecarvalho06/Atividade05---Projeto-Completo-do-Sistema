import express from 'express';
import fs from 'fs/promises';
import conf from './conf.json' assert { type: 'json' };

const app = express();
const PORT = conf.porta;

// rotas
import estoqueRoute from './routes/estoque.js';
import admRoute from './routes/adm.js';
import logRoute from './routes/log.js';

app.use('/estoque', estoqueRoute);
app.use('/adm', admRoute);
app.use('/log', logRoute);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});