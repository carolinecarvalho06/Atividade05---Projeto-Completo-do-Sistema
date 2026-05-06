# Atividade05---Projeto-Completo-do-Sistema

# 🚀 FATEC-217 — Projeto CLI Backend
📦 Validador de Links com Sistema de Rotas
## Alunas:
Priscila de Carvalho Mendes — RA: 2171392511039
Caroline de Carvalho Mendes — RA: 2171392511041
Professor: Vinícius Heltai Pacheco
Matéria: Desenvolvimento Web III

## 📖 Sobre o Projeto
Este projeto consiste na evolução de uma ferramenta de linha de comando (CLI), transformando-a em uma solução mais completa com simulação de backend.
A aplicação é capaz de:


Validar links (URLs)


Traduzir códigos HTTP em mensagens amigáveis


Organizar rotas como um servidor backend


Gerar logs automatizados de análise


O foco está na modularização, organização de responsabilidades e tratamento de erros, simulando o funcionamento de uma aplicação real no lado do servidor.

## 🎯 Objetivo da Atividade


Expandir uma CLI simples para uma arquitetura mais robusta


Implementar separação de responsabilidades (Interface, Processamento, Requisição)


Criar rotas simuladas de backend


Trabalhar com leitura de arquivos .txt e .md


Validar URLs utilizando requisições HTTP


Implementar tratamento de erros eficiente


Automatizar geração de logs


Melhorar a experiência no terminal com saída visual (cores)



## 🧩 Estrutura do Projeto
🔹 Interface (CLI)
Arquivo responsável pela entrada da aplicação:


Recebe argumentos via terminal


Permite entrada de URLs ou arquivos


Exemplo:
node cli.js https://www.exemplo.comnode cli.js ./lista-de-links.md

🔹 Processamento e Extração


Leitura de arquivos com fs.promises


Extração de links com Expressões Regulares (RegEx)



🔹 Validação HTTP


Realiza requisições com node-fetch


Captura status HTTP das URLs



🔹 Backend Simulado (Rotas)
/estoque


Retorna dados simulados (JSON) de produtos


/adm


Verifica integridade do sistema


Confere arquivos essenciais e rotas


/log


Lê e exibe o conteúdo do arquivo log.txt



🔹 Configuração
Arquivo JSON contendo:


Porta do servidor


Nome da aplicação


Outras variáveis globais



🔹 Script de Análise Automatizada


Executa verificação geral do sistema


Testa conectividade das rotas


Registra resultados automaticamente em log.txt



## 🧠 Requisito Chave
Implementação de uma função que traduz códigos HTTP usando switch/case, retornando mensagens amigáveis:
CódigoMensagem200✅ "Site no ar e operante!"400 / 404❌ "Página não encontrada."500⚠️ "Erro interno no servidor do site."Erro DNS🌐 "Domínio inexistente ou erro de rede."

## 🎨 Interface no Terminal
Uso da biblioteca chalk para melhorar a visualização:


Verde → sucesso


Vermelho → erro


Amarelo → alerta



## 📂 Geração de Logs
O sistema cria automaticamente um arquivo log.txt contendo:


Histórico de execuções


Status das URLs analisadas


Resultados da verificação do sistema



## ⚙️ Tecnologias Utilizadas


Node.js


JavaScript (ES Modules)


node-fetch


chalk


fs (File System)
