# Acerta Cobranças — Landing Page (Single Page)

Página única sem rolagem para **regularização de contas de água**, direcionando o atendimento ao assistente virtual 24h no **Telegram** (`https://web.telegram.org/k/#@Acerta_Atendente_bot`).

## Como rodar
```powershell
node .\node_modules\vite\bin\vite.js
```
*(Ou `npm run dev` após configurar `npm config set script-shell "powershell.exe"`)*

Acesse: `http://localhost:5173`

## Configuração (`.env`)
- `VITE_TELEGRAM_BOT_URL`: Link do bot no Telegram (padrão: `https://web.telegram.org/k/#@Acerta_Atendente_bot`).
