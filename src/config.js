const env = import.meta.env;

export const config = {
  appName: 'Acerta Cobranças',
  telegramBotUrl: env.VITE_TELEGRAM_BOT_URL || 'https://web.telegram.org/k/#@Acerta_Atendente_bot',
};
