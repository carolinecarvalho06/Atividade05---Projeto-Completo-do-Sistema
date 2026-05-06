import { extrairLinks } from './leitor.js';
import { validarUrls } from './httpValidacao.js';

const entrada = process.argv[2];

async function main() {
  if (entrada.startsWith('http')) {
    await validarUrls([entrada]);
  } else {
    const links = await extrairLinks(entrada);
    await validarUrls(links);
  }
}

main();