const express = require('express');
const raizControllers = require('./controllers/raizControllers');
const fornecControllers = require('./controllers/fornecControllers');
const produtosControllers = require('./controllers/produtosControllers');
const clientesControllers = require('./controllers/clientesControllers');
const comprasControllers = require('./controllers/comprasControllers');

const routes = express.Router();

routes.get('/', raizControllers.raiz);
//Rotas da tabela fornecedor
routes.get('/fornecedor', fornecControllers.searchFornecedorAllCod);
routes.get('/fornecedorcod/:codfor', fornecControllers.searchFornecedorByCod);
routes.get('/fornecedornome', fornecControllers.searchFornecedorAllNome);

routes.get('/fornecedorByNome/:nome', fornecControllers.searchFornecedorByNome);

routes.post('/fornecedor', fornecControllers.create);
routes.put('/fornecedor/:codfor', fornecControllers.updatefor)
routes.delete('/fornecedor/:codfor', fornecControllers.deleteFor)



//Rotas da tabela Produtos
routes.get('/produtos',produtosControllers.searchProdutosAllCod)

//Rotas da tabela Cliente
routes.get('/clientes', clientesControllers.searchClientesAllCod)
routes.get('/clientesauth', clientesControllers.searchClientes)
routes.post('/clientes', clientesControllers.createClientes)

//Rotas da tabela Compras
routes.get('/compras', comprasControllers.searchComprasAllCod)
routes.post('/compras', comprasControllers.createCompras);
module.exports = routes;
