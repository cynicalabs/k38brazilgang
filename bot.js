// =============================================
// Bot Calculadora de Robux para Discord
// =============================================
// Este bot escuta dois comandos no Discord:
//
//   !calc <quantidade>   → Calcula o preço em BRL a partir de Robux
//   !calcbrl <valor>     → Calcula quantos Robux você recebe por um valor em BRL
//
// Exemplos:
//   !calc 15000    → 15K × R$33 = R$495,00
//   !calcbrl 20    → R$20 / R$33 = 0,606K = ~606 Robux
// =============================================

// Carrega as variáveis de ambiente (ex: token do bot)
require("dotenv").config();

// Importa o discord.js — biblioteca para interagir com a API do Discord
const { Client, GatewayIntentBits } = require("discord.js");

// =============================================
// CONFIGURAÇÃO — altere a taxa aqui!
// =============================================
const CONFIG = {
  // Taxa base: quanto custa 1.000 Robux (1K) em BRL
  RATE_PER_K: 38, // Ex: 1K Robux = R$38,00

  // Chave Pix exibida no final de cada resposta
  PIX_KEY: "nathanlodovico@gmail.com",

  // Comandos disponíveis
  CMD_CALC:    "!calc",    // Calcular preço em BRL a partir de Robux
  CMD_CALCBRL: "!calcbrl", // Calcular Robux a partir de um valor em BRL
};
// =============================================

// Cria o cliente Discord e define quais eventos ele vai ouvir
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,         // Acesso às informações do servidor
    GatewayIntentBits.GuildMessages,  // Receber mensagens dos canais
    GatewayIntentBits.MessageContent, // Ler o conteúdo das mensagens
  ],
});

// -----------------------------------------------
// Evento: Bot conectado e pronto
// -----------------------------------------------
client.once("clientReady", () => {
  console.log(`✅ Bot online como: ${client.user.tag}`);
  console.log(`📌 Taxa configurada: 1K Robux = R$${CONFIG.RATE_PER_K.toFixed(2)}`);
  console.log(`💬 Comandos: ${CONFIG.CMD_CALC} <robux> | ${CONFIG.CMD_CALCBRL} <brl>`);
});

// -----------------------------------------------
// Evento: Uma mensagem foi enviada no canal
// -----------------------------------------------
client.on("messageCreate", (message) => {
  // Ignora mensagens de outros bots (evita loops infinitos)
  if (message.author.bot) return;

  const content = message.content.trim();

  // Verifica qual comando foi usado e chama a função correspondente
  if (content.startsWith(CONFIG.CMD_CALCBRL)) {
    // !calcbrl deve ser verificado ANTES de !calc
    // porque "!calcbrl" começa com "!calc" — sem essa ordem, o !calc
    // capturaria o !calcbrl por engano
    handleCalcBRL(message, content);
  } else if (content.startsWith(CONFIG.CMD_CALC)) {
    handleCalcRobux(message, content);
  }
  // Mensagens que não começam com nenhum comando são ignoradas
});

// -----------------------------------------------
// Função: !calc <quantidade de Robux>
// Calcula o valor em BRL para uma quantidade de Robux
// -----------------------------------------------
function handleCalcRobux(message, content) {
  // Divide a mensagem em partes: ["!calc", "15000"]
  const parts = content.split(/\s+/);

  // Valida: o usuário precisa informar a quantidade
  if (parts.length < 2) {
    return message.reply(
      `❌ **Uso incorreto!**\n` +
      `Informe a quantidade de Robux. Exemplo: \`${CONFIG.CMD_CALC} 15000\``
    );
  }

  const rawInput = parts[1];

  // Converte o valor digitado para número
  const robuxAmount = parseFloat(rawInput);

  // Valida: deve ser um número positivo
  if (isNaN(robuxAmount) || robuxAmount <= 0) {
    return message.reply(
      `❌ **Valor inválido!**\n` +
      `\`${rawInput}\` não é um número válido. Digite uma quantidade positiva de Robux.\n` +
      `Exemplo: \`${CONFIG.CMD_CALC} 15000\``
    );
  }

  // -----------------------------------------------
  // Cálculo: Robux → BRL
  // -----------------------------------------------
  // Converte Robux para K (milhares): ex. 15000 → 15K, 500 → 0,5K
  const amountInK = robuxAmount / 1000;

  // Multiplica pelo preço por K para obter o total em BRL
  const totalBRL = amountInK * CONFIG.RATE_PER_K;

  // -----------------------------------------------
  // Formata e envia a resposta
  // -----------------------------------------------
  const reply =
    `🛒 **Calculadora de Robux**\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `🪙 **Quantidade:** ${formatNumber(robuxAmount)} Robux\n` +
    `📦 **Em K:** ${formatK(amountInK)}\n` +
    `💵 **Valor:** R$ ${formatBRL(totalBRL)}\n` +
    `📌 **Taxa atual:** 1K = R$ ${formatBRL(CONFIG.RATE_PER_K)}\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `💳 **Chave de Pagamento:** ${CONFIG.PIX_KEY}`;

  message.reply(reply);
}

// -----------------------------------------------
// Função: !calcbrl <valor em BRL>
// Calcula quantos Robux o usuário recebe por um valor em BRL
// -----------------------------------------------
function handleCalcBRL(message, content) {
  // Divide a mensagem em partes: ["!calcbrl", "20"]
  const parts = content.split(/\s+/);

  // Valida: o usuário precisa informar o valor
  if (parts.length < 2) {
    return message.reply(
      `❌ **Uso incorreto!**\n` +
      `Informe o valor em BRL. Exemplo: \`${CONFIG.CMD_CALCBRL} 20\``
    );
  }

  const rawInput = parts[1];

  // Converte o valor digitado para número
  // Aceita tanto ponto quanto vírgula como separador decimal
  const brlAmount = parseFloat(rawInput.replace(",", "."));

  // Valida: deve ser um número positivo
  if (isNaN(brlAmount) || brlAmount <= 0) {
    return message.reply(
      `❌ **Valor inválido!**\n` +
      `\`${rawInput}\` não é um valor válido. Digite um valor positivo em BRL.\n` +
      `Exemplo: \`${CONFIG.CMD_CALCBRL} 20\``
    );
  }

  // Valida: o valor mínimo deve ser suficiente para comprar pelo menos 1 Robux
  if (brlAmount < CONFIG.RATE_PER_K / 1000) {
    return message.reply(
      `❌ **Valor muito baixo!**\n` +
      `Com R$ ${formatBRL(brlAmount)} não é possível comprar Robux suficiente.\n` +
      `Exemplo: \`${CONFIG.CMD_CALCBRL} 20\``
    );
  }

  // -----------------------------------------------
  // Cálculo: BRL → Robux
  // -----------------------------------------------
  // Divide o valor em BRL pelo preço por K para obter a quantidade em K
  // Exemplo: 20 / 33 = 0,606K
  const amountInK = brlAmount / CONFIG.RATE_PER_K;

  // Converte K para Robux inteiros (arredonda para baixo)
  // Exemplo: 0,606K = 606 Robux
  const robuxAmount = Math.floor(amountInK * 1000);

  // -----------------------------------------------
  // Formata e envia a resposta
  // -----------------------------------------------
  const reply =
    `🛒 **Calculadora de Robux**\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `💵 **Valor informado:** R$ ${formatBRL(brlAmount)}\n` +
    `📦 **Em K:** ${formatK(amountInK)}\n` +
    `🪙 **Robux recebidos:** ${formatNumber(robuxAmount)} Robux\n` +
    `📌 **Taxa atual:** 1K = R$ ${formatBRL(CONFIG.RATE_PER_K)}\n` +
    `━━━━━━━━━━━━━━━━━━━━━━\n` +
    `💳 **Chave de Pagamento:** ${CONFIG.PIX_KEY}`;

  message.reply(reply);
}

// -----------------------------------------------
// Funções auxiliares de formatação
// -----------------------------------------------

// Formata um número com separador de milhar no padrão brasileiro
// Exemplo: 15000 → "15.000"
function formatNumber(n) {
  return n.toLocaleString("pt-BR", { maximumFractionDigits: 0 });
}

// Formata um valor em K com até 3 casas decimais no padrão brasileiro
// Exemplo: 0.606 → "0,606K"
function formatK(k) {
  return k.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 3 }) + "K";
}

// Formata um valor monetário com 2 casas decimais no padrão brasileiro
// Exemplo: 495 → "495,00"
function formatBRL(n) {
  return n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// -----------------------------------------------
// Registra erros inesperados para não travar silenciosamente
// -----------------------------------------------
client.on("error", (error) => {
  console.error("❌ Erro no cliente Discord:", error);
});

// -----------------------------------------------
// Inicia o bot — faz login com o token do ambiente
// -----------------------------------------------
const token = process.env.DISCORD_BOT_TOKEN;

if (!token) {
  console.error(
    "❌ Variável de ambiente DISCORD_BOT_TOKEN não encontrada.\n" +
    "Adicione-a ao arquivo .env:\n" +
    "  DISCORD_BOT_TOKEN=seu_token_aqui"
  );
  process.exit(1);
}

// Conecta ao Discord
client.login(token).catch((err) => {
  console.error("❌ Falha ao conectar ao Discord:", err.message);
  process.exit(1);
});
