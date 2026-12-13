
const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/plain'
    });

    res.end('Hello! Jenkins CI/CD Pipeline is working successfully.');
});

if (require.main === module) {
    server.listen(PORT, () => {
        console.log(`Application running on port ${PORT}`);
    });
}

module.exports = server;
