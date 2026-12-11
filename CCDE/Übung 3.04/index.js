// Import the HTTP module
const http = require('http');

// Helper function for task (e)
function isPrime(num) {
    // Numbers less than 2 are not prime
    if (num < 2 || !Number.isInteger(num)) return false;

    // Naive loop: check if num is divisible by any number between 2 and num-1
    for (let i = 2; i < num; i++) {
        // if divisible with no remainder, num is not prime
        if (num % i === 0) return false;
    }

    // If the above loop does not find a divisor, num is prime
    return true;
}

// Create a server object
const server = http.createServer((req, res) => {
    // 1. Check if the URL is '/numbers' and the method is 'GET'
    if (req.url === '/numbers' && req.method === 'GET') {
        // 2. Prepare the data
        const numbers = [];
        for (let i = 1; i <= 10; i++)
            numbers.push(i);
        // 3. Write Response Header and Response Data (JSON)
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(numbers));
    } 
    else if (req.url === '/primes' && req.method === 'GET') {
        const primes = [];
        for (let i = 1; i <= 50; i++) {
            if (isPrime(i)) {
                primes.push(i);
            }
        }
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify(primes));
    }
    else {
        // 404 Not Found Error
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
    }
});

// Define the port to listen on
const PORT = 3000;
const SERVER_IP_ADDR = '0.0.0.0';

// Start the server and listen on the specified port
server.listen(PORT, SERVER_IP_ADDR, () => {
    console.log(`Server running at http://${SERVER_IP_ADDR}:${PORT}/`);
});
