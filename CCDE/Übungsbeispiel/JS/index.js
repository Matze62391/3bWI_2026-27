const http = require('http');
const { randomNumber, checkGuess } = require('./helpers');

let secret = randomNumber(100);
let tries = 0;

const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');

    if (url.pathname === '/guess' && req.method === 'GET') {
        const guess = Number(url.searchParams.get('n'));
        tries++;
        const result = checkGuess(guess, secret);

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ guess, result, tries }));

        // Game won: start a new round
        if (result === 'correct') {
            secret = randomNumber(100);
            tries = 0;
        }
    }
    else if (url.pathname === '/hint' && req.method === 'GET') {
        const type = secret % 2 === 0 ? 'even' : 'odd';
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ hint: `The secret number is ${type}` }));
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
    }
});

server.listen(3000, '0.0.0.0', () => {
    console.log('Game server running on port 3000');
});
