module.exports = {
    async raiz(req, res){
        const html = `
        <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css">
    <title>Document</title>
</head>
<body>
    <header>Documentação API</header>
    <main>
    
    <div class="menu">
    <details class="clientes">
        <summary class="clisuma">Clientes</summary>
    </details>
    </div>


    <h2>Rotas disponíveis:</h2>
                <ul>
                    <!-- Rotas Compra -->
                    <details class="detasuave">
                        <summary class="item"><code class="get">GET</code> /compras - Busca todas as compras</summary>
                        <p class="pget"><code class="get">200 (Sucesso)</code></p>
                        <div class="divsuave">
                                   <pre class="preprad">
                                <p>{
    "codcomp": 206,
    "codcli": 171,
    "codpro": 1827,
    "qtda": 4,
    "preco": "30.88",
    "datacomp": "2025-09-19T02:07:26.179Z"
},</p>
                           
                            </pre>
                        </div>
                    </details>
                     <details class="detasuave">
                        <summary class="item"><code class="post">POST</code> /compras - Cria uma nova compra</summary>
                        <p class="ppost"><code class="post">201 (Created)</code></p> 
                    </details>
                   
                    <!--Rota Cliente-->
                     <details class="detasuave">
                        <summary class="item"><code class="get">GET</code> /clientes - Consulta todos os clientes</summary>
                        <p class="pget"><code class="get">200 (Sucesso)</code></p>
                        <div class="divsuave">
                                   <pre class="preprad">
                                <p>{
    "codcli": 152,
    "nome": "João Silva",
    "email": "joao.silva@email.com",
    "uf": "SP",
    "password": "senha123",
    "level": 1,
    "createdat": "2024-10-13T22:17:54.803Z",
    "image": null
},</p>
                           
                            </pre>
                        </div>
                    </details>
                    <!--Rotas Produto-->

                    <!--Produtos-->
                    <details class="detasuave">
                        <summary class="item"><code class="get">GET</code> /produtos - Consulta todos os produtos</summary>
                        <p class="pget"><code class="get">200 (Sucesso)</code></p>
                        <div class="divsuave">
                                   <pre class="preprad">
                                <p>{
    "codpro": 1778,
    "nome": "KarolS2",
    "descri": "Fazendo POST para TESTES!",
    "fabricante": "Karol",
    "qtda": 1,
    "preco": "1.00",
    "custo": "12222.00",
    "data": "2024-11-22T03:31:43.736Z"
},</p>
                           
                            </pre>
                        </div>
                    </details>
                    <!--Produtos id-->
                    <details class="detasuave">
                        <summary class="item"><code class="put">PUT</code> /produtos/:id - Atualiza um produto existente</summary>
                        <p class="pget"><code class="get">200 (Sucesso)</code></p>
                        <div class="divsuave">
                                   <pre class="preprad">
                                <p>{
    "codpro": 1778,
    "nome": "KarolS2",
    "descri": "Fazendo POST para TESTES!",
    "fabricante": "Karol",
    "qtda": 1,
    "preco": "1.00",
    "custo": "12222.00",
    "data": "2024-11-22T03:31:43.736Z"
},</p>
                           
                            </pre>
                        </div>
                    </details>
    
                    <!--Rotas Fornecedor-->
                    <details class="detasuave">
                        <summary class="item"><code class="get">GET</code> /fornecedor - Consulta todos os fornecedores</summary>
                        <p class="pget"><code class="get">200 (Sucesso)</code></p>
                        <div class="divsuave">
                                   <pre class="preprad">
                                <p>{
     "codfor": 27,
    "nome": "Pedro alvares c.",
    "email": "Caravelas.espelho@gmail.com",
    "uf": "pt",
    "password": "Ladrãodeterra@espelhos",
    "level": 1,
    "createdat": "2025-05-23T14:43:29.281Z"
},</p>
                           
                            </pre>
                        </div>
                    </details>

                    <details class="detasuave">
                        <summary class="item"><code class="get">GET</code> /fornecedorcod/:codfor - Consulta os fornecedores por código</summary>
                        <p class="pget"><code class="get">200 (Sucesso)</code></p>
                        <div class="divsuave">
                                   <pre class="preprad">
                                <p>{
    "codfor": 47,
    "nome": "caca",
    "email": "caca.js@email.com",
    "uf": "RJ",
    "password": "senha890",
    "level": 2,
    "createdat": "2025-05-29T14:47:32.337Z"
},</p>
                           
                            </pre>
                        </div>
                    </details>

                    <details class="detasuave">
                        <summary class="item"><code class="get">GET</code> /fornecedornome - Busca o nome de todos os fornecedores</summary>
                        <p class="pgetalone"><code class="get">200 (Sucesso)</code></p>
                    </details>
                    
                    <details class="detasuave">
                        <summary class="item"><code class="get">GET</code> /fornecedorByNome/:nome - Consulta fornecedor por nome</summary>
                        <p class="pget"><code class="get">200 (Sucesso)</code></p>
                        <div class="divsuave">
                                   <pre class="preprad">
                                <p>{
    "codfor": 249,
    "nome": "Henrique",
    "email": "111",
    "uf": "21",
    "password": "111",
    "level": 111,
    "createdat": "2025-07-11T04:17:16.917Z"
},</p>
                           
                            </pre>
                        </div>
                    </details>

                     <details class="detasuave">
                        <summary class="item"><code class="post">POST</code> /fornecedor - Cria novo fornecedor</summary>
                        <p class="ppost"><code class="post">201 (Created)</code></p>
                    </details>

                    <details class="detasuave">
                        <summary class="item"><code class="put">PUT</code> /fornecedor:codfor - Atualiza um fornecedor existente</summary>
                        <p class="pgetalone"><code class="get">200 (Sucesso)</code></p>
                    </details>

                    <details class="detasuave">
                        <summary class="item"><code class="delete">DELETE</code> /fornecedorByNome/:codfor - Apaga fornecedor por código</summary>
                        <p class="pdel"><code class="delete">200 (Sucesso)</code></p>
                        <div class="divsuave">
                                   <pre class="preprad">
                                <p>{
Exclusão efetuada com sucesso
},</p>
                           
                            </pre>
                        </div>
                    </details>

                </ul>
    </main>
    <style>
        body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f4f9f4;
    color: #333;
    margin: 0;
    padding: 0;
}
header {
    background-color: #ffa033;
    color: white;
    font-size: 35px;
    font-weight: bold;
    padding: 20px;
    text-align: center;
    box-shadow: 0 2px 5px rgba(0,0,0,0.2);
    }
main {
    padding: 30px;
    max-width: 800px;
    margin: auto;
}
h2 {
    color: #285ba7;
    }
ul {
    list-style-type: none;
    padding: 0;
    }
li {
    background-color: #ffa03356;
    margin: 10px 0;
    padding: 15px;
    border-left: 5px solid #ffa033;
    border-radius: 5px;
    transition: transform 0.2s;
}
li:hover {
    transform: translateX(5px);
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
code {
    color: white;
    padding: 2px 6px;
    border-radius: 4px;
    font-family: monospace;
}
.get{
    background-color: rgb(0, 218, 0);
}
.post{
    background-color:rgb(76, 133, 255) ;
}
.put{
    background-color: yellow;
    color: black;
}
.delete{
    background-color: red;
}
h1{
    text-align: center;

}

summary{
    list-style-type: "";
    background-color: #ffa03356;
    margin: 10px 0;
    padding: 15px;
    border-left: 5px solid #ffa033;
    border-radius: 5px;
    transition: transform 0.2s;
}

.pget{
    margin: 10px 0;
    padding: 15px;
    border-left: 5px solid rgba(0, 218, 0, 0.685);
    background-color: rgba(0, 218, 0, 0.342);
}
.ppost{
    margin: 10px 0;
    padding: 15px;
    border-bottom-right-radius: 10px;
    border-bottom-left-radius: 10px;
    border-left: 5px solid #33cfff;
    color: white;
    background-color: #33cfffa1;
    display: flex;
}

.pgetalone{
    margin: 10px 0;
    padding: 15px;
    border-bottom-right-radius: 10px;
    border-bottom-left-radius: 10px;
    border-left: 5px solid rgba(0, 218, 0, 0.685);
    color: white;
    background-color: rgba(0, 218, 0, 0.342);
    display: flex;
}
.pdel{
    margin: 10px 0;
    padding: 15px;
    border-left: 5px solid red;
    color: white;
    background-color: rgba(255, 0, 0, 0.658);
    display: flex;
}

pre{
    display: flex;
    text-align: left;
    justify-content: center;

    border-left: 5px solid #ffa033;
    background-color: #ffa03356;
    border-end-end-radius: 10px;
    border-bottom-left-radius: 10px;
    padding: 0px;
    margin: 0px;
    
}
pre p{
    border-left: 5px solid #33cfff;
    color: white;
    background-color: black;
    display: flex;
    border-radius: 10px;
}



/* transições */
.divsuave summary{
    cursor: pointer;
    
}
.detasuave .divsuave{
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.09s ease-in-out;
}

.detasuave[open] .divsuave{
    max-height: 200px;
}

.detasuave{
    transition: transform 0.2s;
}
.item{
    cursor: pointer;
    transition: .35s;
}
ul p :hover > :not(:hover){
    opacity: .4;
    transform: scale(0.9);
}

.detasuave:hover{
     transform: translateX(5px);
}

.detasuave[open]:hover{
    transform: scale(1.1);
    transition: 1.2s;
}

.clientes{
    display: absolute;
}

.clisuma{
    list-style-type: "";
    background-color: #7e7e7e1f;
    margin: 10px 0;
    padding: 15px;
    border-left: 5px solid #636363;
    border-radius: 5px;
    transition: transform 0.2s;
    width: 130px;
}
    </style>
</body>
</html>
        `;

        return res.send(html);
    }
}