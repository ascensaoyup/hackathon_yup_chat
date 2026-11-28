import { MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { config } from '../config';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <a href="/" aria-label="Acerta Cobranças — início">
          <Logo />
        </a>
        <div className="header-actions">
          <span className="header-status">Atendimento 24hrs</span>
          <a
            href={config.telegramBotUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <MessageCircle size={16} /> Falar com assistente
          </a>
        </div>
      </div>
    </header>
  );
}
