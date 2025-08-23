import express from "express";
import princesas from "./scr/data/princesas.js";

const serverPort = 3000;
const app= express();

app.use(express.json());

// Rota principal - retornando mensagem de boas-vindas
app.get('/',(req,res)=> {
    res.send(`Bem-vindos(as) ao reino mágico das Princesas da Disney 🩰 👑!`)
});

//  listar todas das princesas
app.get('/princesas',(req,res) => {
    res.json(princesas);
});

// Rotas das princesas por ID
app.get("/princesa/:id", (req,res) => {

    let id = req.params.id;
    id= parseInt(id);
    const princesa = princesas.find(b => b.id === id);

    if(princesa){
        res.status(200).json(princesa)
    } else{
        res.status(404).json({
            mensagem: `Princesa com id ${id} não encontrada 👑!`
        });
    } 
})

//get by name
app.get("/princesas/nome/:nome",(req,res) =>{
    let nome = req.params.nome.toLowerCase();

    const princesasEncontradas = princesas.filter(b => b.nome.toLowerCase().includes(nome))
if(princesasEncontradas.length > 0){

    res.status(200).json(princesasEncontradas);
}else{
    res.status(404).json({
        mensagem:"Nenhuma princesa com esse nome encontrada 🎀 !"
    })
}
});

//get by reino 
app.get("/princesas/reino/:reino", (req,res) =>{
    let reino = req.params.reino;
    const princesasReino = princesas.filter(b =>b.reino.toLowerCase() === reino.toLowerCase());
    if(princesasReino.length > 0){
        res.status(200).json(princesasReino);
    } else {
        res.status(404).json({
            mensagem:"Nenhuma princesa encontrada nesse reino 🏰 !"
        })
    }

});

// Rota para buscar princesas vivas
app.get("/princesas/vivos/sim", (req,res) =>{
    const resultado = princesas.filter((b) => b.ativa === true);

    if(resultado.length > 0){
        res.status(200).json(resultado)
    } else{
        res.status(404).json({erro: "Nenhuma princesa viva encontrada ❌"})
    }
});

// Iniciar servidor
app.listen(serverPort, () => {
  console.log(`✨ Servidor do Castelo Mágico iniciado em: http://localhost:${serverPort}`);
  console.log(`👑 Pronto para receber novas princesas e heróis!`);
});