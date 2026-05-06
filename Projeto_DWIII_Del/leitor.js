import fs from 'fs/promises';

export async function extrairLinks(caminho) {
  const texto = await fs.readFile(caminho, 'utf-8');

  const regex = /(https?:\/\/[^\s]+)/g;
  return texto.match(regex);
}