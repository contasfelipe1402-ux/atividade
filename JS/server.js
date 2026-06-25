const express = require("express");
const path = require("path");

const app = express();
const port = 3000;

// pasta pública
const publicPath = path.join(__dirname, "public");

app.use(express.static(publicPath));

// rota principal
app.get("/", (req, res) => {
    res.sendFile(path.join(publicPath, "index.html"));
});

app.listen(port, () => {
    console.log(`Rodando em http://localhost:${port}`);
});