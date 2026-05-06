import chalk from 'chalk';

export function traduzStatus(status) {
    if (status === 200) {
        return chalk.green("Site no ar e operante!");
    }
    if (status === 400 || status === 404) {
        return chalk.red("Página não encontrada.");
    }
    if (status === 500) {
        return chalk.yellow("Erro interno no servidor.");
    }
    return chalk.red("Erro desconhecido.");
}