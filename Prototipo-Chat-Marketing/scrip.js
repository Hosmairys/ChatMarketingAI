function enviarPergunta() {
  // Pega o campo de texto (pergunta do usuário)
  const input = document.getElementById("pergunta");
  // Pega o contêiner do chat onde ficam as mensagens
  const chat = document.getElementById("chat");
  // Pega o texto digitado pelo usuário
  const pergunta = input.value.trim();

  // Se o campo estiver vazio, não faz nada
  if (pergunta === "") return;

  /* ======== CRIAR A MENSAGEM DO USUÁRIO ======== */
  const userMsg = document.createElement("div");
  userMsg.classList.add("user-msg");
  userMsg.innerHTML = `<img src="./assets/img/user.svg" alt="User"><p>${pergunta}</p>`;
  chat.appendChild(userMsg);

  // Limpa o campo de texto
  input.value = "";

  /* ======== DEFINIR A RESPOSTA SIMULADA DO BOT ======== */
  let resposta = "";

  // Analisa a pergunta e responde baseado em palavras-chave
  if (pergunta.toLowerCase().includes("facebook")) {
    resposta = "📌 Sugestão: use imagens de alta qualidade, títulos curtos e anúncios segmentados.";
  } else if (pergunta.toLowerCase().includes("produto")) {
    resposta = "📌 Sugestão: destaque diferenciais, adicione provas sociais e uma boa descrição.";
  } else if (pergunta.toLowerCase().includes("venda")) {
    resposta = "📌 Sugestão: crie promoções, use escassez como gatilho e incentive avaliações.";
  } else {
    resposta = "📌 Estratégia geral: invista em boas imagens, textos objetivos e anúncios pagos.";
  }

  /* ======== MOSTRAR A RESPOSTA DO BOT ======== */
  // Delay de 600ms para parecer mais natural
  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.classList.add("bot-msg");
    botMsg.innerHTML = `<img src="./assets/img/bot.svg" alt="Bot"><p>${resposta}</p>`;
    chat.appendChild(botMsg);

    // Rola automaticamente para a última mensagem
    chat.scrollTop = chat.scrollHeight;
  }, 600);
}
