import express from 'express';

const host = '0.0.0.0';
const porta = 3000;

const server = express();

server.get('/', (requisicao, resposta) => {
    resposta.send(`
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Cadastrar Equipe - LoL</title>
  <style>
    body{
      background:#0f172a;
      color:white;
      font-family:Arial;
      display:flex;
      justify-content:center;
      padding:40px;
      background-image: url("https://4kwallpapers.com/images/wallpapers/league-of-legends-1920x1080-10569.jpg");
    }
    .card{
      background:#1e293b;
      padding:30px;
      border-radius:12px;
      width:420px;
    }
    .section{
      background:#0f1a30;
      padding:20px;
      border-radius:10px;
      margin-top:20px;
      border:1px solid #243556;
    }
    h2{margin-bottom:10px}
    h3{
      margin-bottom:10px;
      color:#f59e0b;
    }
    input{
      width:100%;
      padding:12px;
      margin-top:10px;
      border:none;
      border-radius:8px;
      background:#0f172a;
      color:white;
    }
    button{
      width:100%;
      padding:12px;
      margin-top:20px;
      border:none;
      border-radius:8px;
      background:#22c55e;
      font-weight:bold;
      cursor:pointer;
      color:black;
    }
    button:hover{
      background:#16a34a;
    }
  </style>
</head>

<body>
  <div class="card">
    <h2>Cadastrar Equipe de League of Legends</h2>

    <form>

      <!-- DIV 1 -->
      <div class="section">
        <h3>Informações da Equipe</h3>

        <input name="teamName" placeholder="Nome da equipe" required>
      </div>

      <!-- DIV 2 -->
      <div class="section">
        <h3>Jogadores</h3>

        <input name="top" placeholder="Toplaner" required>
        <input name="jungle" placeholder="Jungler" required>
        <input name="mid" placeholder="Midlaner" required>
        <input name="adc" placeholder="ADC (Atirador)" required>
        <input name="support" placeholder="Suporte" required>
      </div>

   <button type="button" id="btnSalvar">Salvar equipe</button>
    </form>

    <!-- LISTA DAS EQUIPES NA MESMA PÁGINA -->
    <div id="lista" class="section">
      <h3>Equipes cadastradas</h3>
      <div id="itens"></div>
    </div>

  </div>

<script>
  const btn = document.getElementById("btnSalvar");
  const itens = document.getElementById("itens");

  btn.addEventListener("click", () => {

    const teamName = document.querySelector("input[name='teamName']").value;
    const top = document.querySelector("input[name='top']").value;
    const jungle = document.querySelector("input[name='jungle']").value;
    const mid = document.querySelector("input[name='mid']").value;
    const adc = document.querySelector("input[name='adc']").value;
    const support = document.querySelector("input[name='support']").value;

    if(!teamName || !top || !jungle || !mid || !adc || !support){
      alert("Preencha todos os campos!");
      return;
    }

    const bloco = document.createElement("div");
    bloco.style.marginTop = "15px";
    bloco.style.padding = "15px";
    bloco.style.border = "1px solid #243556";
    bloco.style.background = "#0f1a30";
    bloco.style.borderRadius = "8px";

bloco.innerHTML = \`
  <strong>\${teamName}</strong><br><br>
  Top: \${top}<br>
  Jungle: \${jungle}<br>
  Mid: \${mid}<br>
  ADC: \${adc}<br>
  Suporte: \${support}<br><br>

  <button class="del" style="
      padding:6px 12px;
      border:none;
      background:#ef4444;
      color:white;
      border-radius:6px;
      cursor:pointer;
  ">Excluir</button>
\`;

// BOTÃO DE EXCLUIR --------------------------
bloco.querySelector(".del").addEventListener("click", () => {
    bloco.remove();  // remove o bloco da lista
});


    itens.appendChild(bloco);

    document.querySelector("form").reset();
  });
</script>

</body>
</html>

    `);
}); 

server.listen(porta, host, ()=> {
    console.log(`Servidor escutando em http://${host}:${porta}`);
});
