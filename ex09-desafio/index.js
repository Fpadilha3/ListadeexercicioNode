const express = require('express');
const fs = require('fs');

const app = express();
const porta = 3000;

// Função para salvar logs
function salvarLog(url) {

    const data = new Date().toLocaleString('pt-BR');

    const mensagem = `[${data}] URL acessada: ${url}\n`;

    fs.appendFile('log.txt', mensagem, (erro) => {
        if (erro) {
            console.log('Erro ao salvar log');
        }
    });
}

// CSS
const estilo = `
<style>

    body{
        font-family: Arial;
        background: linear-gradient(135deg, #0077cc, #00c6ff);
        color: white;
        text-align: center;
        margin: 0;
    }

    nav{
        background-color: rgba(0,0,0,0.3);
        padding: 15px;
    }

    nav a{
        color: white;
        text-decoration: none;
        margin: 15px;
        font-weight: bold;
    }

    .caixa{
        margin-top: 80px;
    }

</style>
`;

// Menu
const menu = `
<nav>
    <a href="/">Início</a>
    <a href="/sobre">Sobre</a>
    <a href="/contato">Contato</a>
</nav>
`;

// Página inicial
app.get('/', (req, res) => {

    salvarLog(req.url);

    const horario = new Date().toLocaleString('pt-BR');

    res.send(`
        ${estilo}
        ${menu}

        <div class="caixa">
            <h1>🏆 Página Inicial</h1>
            <p>Bem-vindo ao servidor Node.js!</p>

            <h3>Horário atual:</h3>
            <p>${horario}</p>
        </div>
    `);
});

// Página sobre
app.get('/sobre', (req, res) => {

    salvarLog(req.url);

    const horario = new Date().toLocaleString('pt-BR');

    res.send(`
        ${estilo}
        ${menu}

        <div class="caixa">
            <h1>📘 Sobre</h1>
            <p>Aluno: Felipe Souza</p>
            <p>Curso: Técnico em Informática</p>

            <h3>Data e hora:</h3>
            <p>${horario}</p>
        </div>
    `);
});

// Página contato
app.get('/contato', (req, res) => {

    salvarLog(req.url);

    const horario = new Date().toLocaleString('pt-BR');

    res.send(`
        ${estilo}
        ${menu}

        <div class="caixa">
            <h1>📞 Contato</h1>
            <p>Email: souzafelipepadilha@gmail.com</p>
            <p>Telefone: (51) 99335995</p>

            <h3>Data e hora:</h3>
            <p>${horario}</p>
        </div>
    `);
});

// Servidor
app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});