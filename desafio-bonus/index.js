const http = require('http');
const fs = require('fs');

const porta = 3000;

// Função para salvar logs
function salvarLog(url) {

    const data = new Date().toLocaleString('pt-BR');

    const texto = `[${data}] Página acessada: ${url}\n`;

    fs.appendFile('log.txt', texto, (erro) => {

        if (erro) {
            console.log('Erro ao salvar log');
        }

    });
}

// CSS
const estilo = `
<style>

    body{
        margin: 0;
        font-family: Arial;
        background: linear-gradient(135deg, #141e30, #243b55);
        color: white;
        text-align: center;
    }

    nav{
        background-color: rgba(0,0,0,0.4);
        padding: 15px;
    }

    nav a{
        color: white;
        text-decoration: none;
        margin: 15px;
        font-weight: bold;
    }

    .conteudo{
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

// Criando servidor
const servidor = http.createServer((req, res) => {

    salvarLog(req.url);

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

    const horario = new Date().toLocaleString('pt-BR');

    // Página inicial
    if(req.url === '/') {

        res.end(`
            ${estilo}
            ${menu}

            <div class="conteudo">
                <h1>🏠 Página Inicial</h1>
                <p>Bem-vindo ao mini site em Node.js puro!</p>

                <h3>Horário atual:</h3>
                <p>${horario}</p>
            </div>
        `);

    }

    // Página sobre
    else if(req.url === '/sobre') {

        res.end(`
            ${estilo}
            ${menu}

            <div class="conteudo">
                <h1>📘 Sobre</h1>
                <p>Aluno: felipe padilha</p>
                <p>Curso: Técnico em Informática</p>

                <h3>Horário atual:</h3>
                <p>${horario}</p>
            </div>
        `);

    }

    // Página contato
    else if(req.url === '/contato') {

        res.end(`
            ${estilo}
            ${menu}

            <div class="conteudo">
                <h1>📞 Contato</h1>
                <p>Email: souzafelipepadilha@gmail.com</p>
                <p>Telefone: (51) 99335995</p>

                <h3>Horário atual:</h3>
                <p>${horario}</p>
            </div>
        `);

    }

    // Página não encontrada
    else {

        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });

        res.end(`
            ${estilo}

            <div class="conteudo">
                <h1>❌ 404</h1>
                <p>Página não encontrada</p>
            </div>
        `);

    }

});

// Rodando servidor
servidor.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});