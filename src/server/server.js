const express = require("express");
const cors = require("cors");
const routes = require('./routes');

const app = express();
 
app.use(cors());
app.use(express.json());

const backend = express();
backend.use(cors());
backend.use(express.json());


backend.use(routes);

const PORT = process.env.PORT_SERVER || 3031;
backend.listen(PORT, () => {
  console.log(`Servidor Express rodando na porta ${PORT}`);
});