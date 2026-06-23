# 🤖 Bot Calculadora de Robux

Bot para Discord que calcula preços de Robux em BRL.

## Comandos disponíveis

| Comando | Descrição | Exemplo |
|---|---|---|
| `!calc <robux>` | Calcula o preço em BRL | `!calc 15000` |
| `!calcbrl <valor>` | Calcula quantos Robux você recebe | `!calcbrl 20` |

---

## ⚙️ Como alterar a taxa

Abra o arquivo `bot.js` e procure esta linha:

```js
RATE_PER_K: 33,  // Ex: 1K Robux = R$33,00
```

Troque o `33` pelo valor que quiser e salve.

---

## 🚀 Como hospedar de graça (Railway)

### Passo 1 — Criar conta
- Acesse [railway.app](https://railway.app) e crie uma conta (pode usar o Google)

### Passo 2 — Criar projeto
- Clique em **New Project**
- Escolha **Deploy from GitHub repo** ou **Empty Project**
- Se usar GitHub: suba esta pasta no seu GitHub primeiro, depois conecte
- Se usar Empty Project: clique em **Add a Service → GitHub Repo** após enviar o código

### Passo 3 — Configurar a variável de ambiente
- No painel do seu serviço, clique em **Variables**
- Clique em **New Variable**
- Nome: `DISCORD_BOT_TOKEN`
- Valor: cole o token do seu bot do Discord

### Passo 4 — Deploy
- O Railway vai instalar as dependências e rodar `node bot.js` automaticamente
- Seu bot ficará **online 24/7** mesmo com o computador desligado ✅

---

## 🚀 Como hospedar de graça (Render)

### Passo 1 — Criar conta
- Acesse [render.com](https://render.com) e crie uma conta gratuita

### Passo 2 — Criar serviço
- Clique em **New → Background Worker**
- Conecte ao seu repositório GitHub com estes arquivos
- O Render vai detectar o `render.yaml` automaticamente

### Passo 3 — Configurar o token
- Na seção **Environment**, adicione:
  - `DISCORD_BOT_TOKEN` = seu token do bot

### Passo 4 — Deploy
- Clique em **Create Background Worker**
- Seu bot ficará online 24/7 ✅

---

## 📁 Arquivos do projeto

```
bot.js          → Código principal do bot
package.json    → Dependências do projeto
Procfile        → Configuração para Railway/Heroku
render.yaml     → Configuração para Render
.env.example    → Exemplo do arquivo de variáveis
.gitignore      → Arquivos ignorados pelo Git
```

---

## ❓ Onde pego o token do bot?

1. Acesse [discord.com/developers/applications](https://discord.com/developers/applications)
2. Clique no seu aplicativo
3. Vá em **Bot** no menu lateral
4. Clique em **Reset Token** e copie o token
