const formulario = document.querySelector("#formulario");
const input = document.querySelector("#tarefa");
const lista = document.querySelector("#lista");
const mensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");
async function carregarTarefas(){
    const resposta = await fetch("/tarefas");
    const tarefas = await resposta.json();
    lista.innerHTML = "";
    tarefas.forEach(function(tarefa){
        const item = document.createElement("li");
        item.textContent = tarefa.texto;
        lista.appendChild(item);
    });
    contador.textContent = "Total de tarefas: " + tarefas.length;
}
formulario.addEventListener("submit", async function(evento){
    evento.preventDefault();
    let texto = input.value.trim();
    if(texto===""){
        mensagem.textContent="Digite uma tarefa.";
        return;
    }
    mensagem.textContent="";
    texto = texto.charAt(0).toUpperCase() + texto.slice(1);
    await fetch("/tarefas",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            texto:texto
        })
    });
    input.value="";
    mensagem.textContent="Tarefa adicionada com sucesso!";
    carregarTarefas();
});
carregarTarefas();