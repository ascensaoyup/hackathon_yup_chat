import { config } from '../config';

/** Abre o atendimento do bot no Telegram em uma nova aba. */
export function openChat() {
  window.open(config.telegramBotUrl, '_blank', 'noopener,noreferrer');
}
