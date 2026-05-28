const express = require('express');

const app = express();
const porta = 3000;

// CSS simples
const estilo = `
    <style>
        body{
            font-family: Arial;
            background-color: #f0f4f8;
            text-align: center;
            margin: 0;
        }

        nav{
            background-color: #0077cc;
            padding: 15px;
        }

        nav a{
            color: white;
            text-decoration: none;
            margin: 15px;
            font-weight: bold;
        }

        h1{
            color: #0077cc;
        }

        .caixa{
            margin-top: 40px;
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

// Horário atual
function horarioAtual() {
    return new Date().toLocaleString('pt-BR');
}

// Página inicial
app.get('/', (req, res) => {
    res.send(`
        ${estilo}
        ${menu}

        <div class="caixa">
            <h1>Página Inicial</h1>
            <p>Bem-vindo ao meu site!</p>
            <p>Horário atual: ${horarioAtual()}</p>
        </div>
    `);
});

// Página sobre
app.get('/sobre', (req, res) => {
    res.send(`
        ${estilo}
        ${menu}

        <div class="caixa">
            <h1>Sobre o Aluno</h1>
            <p>Nome:Felipe padilha </p>
            <p>Curso: Técnico em Informática</p>
            <p>Horário atual: ${horarioAtual()}</p>
        </div>
    `);
});

// Página contato
app.get('/contato', (req, res) => {
    res.send(`
        ${estilo}
        ${menu}

        <div class="caixa">
            <h1>Contato</h1>
            <p>Email: souzafeliepepadilha@gmail.com</p>
            <p>Telefone: (51) 99335995</p>
            <p>Horário atual: ${horarioAtual()}</p>
        </div>
    `);
});

// Servidor
app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});