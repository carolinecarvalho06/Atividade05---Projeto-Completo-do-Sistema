import fs from 'fs/promises';
import fetch from 'node-fetch';

const arquivos = ['cli.js', 'leitor.js', 'httpValidacao.js'];

async function verificarArquivos() {
    return arquivos.map(arq => {
        return `${arq}: ${require('fs').existsSync(arq) ? 'OK' : 'FALTANDO'}`;
    });
}

async function testarRotas() {
    const rotas = ['/estoque', '/adm', '/log'];
    const resultados = [];

    for (let rota of rotas) {
        try {
            const res = await fetch(`http://localhost:3000${rota}`);
            resultados.push(`${rota}: ${res.status}`);
        } catch {
            resultados.push(`${rota}: ERRO`);
        }
    }

    return resultados;
}

async function gerarLog() {
    const arquivosStatus = await verificarArquivos();
    const rotasStatus = await testarRotas();

    const log = `
===== LOG DO SISTEMA =====
Data: ${new Date().toLocaleString()}

Arquivos:
${arquivosStatus.join('\n')}

Rotas:
${rotasStatus.join('\n')}

==========================
`;

    await fs.appendFile('./data/log.txt', log);
    console.log("Log gerado com sucesso!");
}

gerarLog();