const express = require("express");
const app = express();
const porta = 3000;
app.use(express.json());
app.use(express.static("public"));
const tarefas = [];
app.get("/tarefas", function(req,res){
    res.json(tarefas);
});
app.post("/tarefas", function(req,res){
    const texto = req.body.texto;
    tarefas.push({
        texto:texto
    });
    res.json({
        mensagem:"Tarefa cadastrada!"
    });
});
app.listen(porta,function(){
    console.log("Servidor rodando em http://localhost:3000");
});