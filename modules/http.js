const http = require("http");

const port = 8080;

const server = http.createServer((req, res) => {
  if (req.url == "/home") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>home page</h1>");
  }
  if (req.url == "/users") {
    const users = [
      {
        name: "John Doe",
        email: "John@gmail.com",
      },
      {
        name: "Maria Dua",
        email: "maria@hotmail.com",
      },
    ];
    res.writeHead(200, { "content-type": "aplication/json" });
    res.end(JSON.stringify(users));
  }
});

server.listen(port, () => console.log(`rodando na porta ${port}!`));
