const http = require('http');

const PORT = 3000;

const server = http.createServer(async(req,res) => {
    console.log("This callback function is executed whenever any request comes to the server");

    if(req.method == 'GET'){
        res.end('GET');
    } else  if(req.method == 'POST'){
        res.end('POST');
    } else {
        res.end('PATCH OR PUT OT DELETE REQUEST');
    }
});

server.listen(PORT, () => {
    console.log('server is listening on ',`http://localhost:${PORT}`);
});