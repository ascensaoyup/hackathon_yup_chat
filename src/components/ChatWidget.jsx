import { MessageCircle } from 'lucide-react';
import { config } from '../config';

/** Botão flutuante de acesso rápido ao assistente no Telegram */
export default function ChatWidget() {
  return (
    <a
      href={config.telegramBotUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="chat-fab"
      aria-label="Abrir assistente no Telegram"
      title="Falar com assistente no Telegram"
    >
      <MessageCircle size={26} />
    </a>
  );
}
