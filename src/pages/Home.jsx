import { ArrowRight, BadgePercent, CalendarCheck, Droplets, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { config } from '../config';

export default function Home() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="pill">
            <Sparkles size={15} /> Atendimento inteligente 24h
          </span>
          <h1>
            Regularize sua <span className="text-gradient">conta de água</span> sem sair de casa
          </h1>
          <p className="hero-lead">
            Consulte débitos, negocie faturas atrasadas com desconto e pague na hora via Pix ou boleto.
            Simples, seguro e com atendimento a qualquer hora do dia.
          </p>
          <ul className="hero-points">
            <li><BadgePercent size={18} /> Até 90% de desconto em juros e multa</li>
            <li><CalendarCheck size={18} /> Parcelamento em até 12x</li>
            <li><Zap size={18} /> Baixa rápida com Pix</li>
          </ul>
        </div>

        <div className="hero-card card">
          <div className="hero-card-head">
            <span className="icon-bubble"><Droplets size={22} /></span>
            <div>
              <h2>Consulte seus débitos</h2>
              <p>Rápido, gratuito e sem cadastro.</p>
            </div>
          </div>

          <p className="hero-card-desc">
            Inicie o atendimento com nosso assistente virtual no Telegram para consultar faturas em aberto, simular descontos e emitir Pix ou boleto.
          </p>

          <a
            href={config.telegramBotUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg btn-block"
          >
            Consultar débitos <ArrowRight size={18} />
          </a>

          <p className="doc-hint">
            <ShieldCheck size={14} className="inline-icon" /> Seus dados são protegidos conforme a LGPD.
          </p>
        </div>
      </div>
    </section>
  );
}
