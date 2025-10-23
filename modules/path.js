const path = require("path");

// Nome do arquivo atual (Basename)
console.log(path.basename(__filename));

//Diretório atual (dirname)
console.log(path.dirname(__filename));

//extensao do arquivo(extname)
console.log(path.extname(__filename));

//criar objeto path (Parse)
console.log(path.parse(__filename));

//juntar caminhos de arquivos(join)
console.log(path.join(__dirname, `test`, `test.html`));
