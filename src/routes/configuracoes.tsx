import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/admin/Topbar";

export const Route = createFileRoute("/configuracoes")({ component: Configuracoes });

function Configuracoes() {
  return (
    <>
      <Topbar title="Configurações" subtitle="Perfil do corretor e preferências do painel" />
      <div className="p-8 max-w-3xl space-y-6">
        <Card title="Perfil público" eyebrow="Corretor">
          <Row label="Nome"><input className={inp} defaultValue="Felipe Vasconcelos" /></Row>
          <Row label="CRECI"><input className={inp} defaultValue="CRECI 12345-PA" /></Row>
          <Row label="E-mail"><input className={inp} defaultValue="contato@felipevasconcelos.com.br" /></Row>
          <Row label="WhatsApp"><input className={inp} defaultValue="(93) 99999-0000" /></Row>
          <Row label="Bio">
            <textarea rows={4} className={inp} defaultValue="Corretor de imóveis em Santarém-PA, com atuação em casas de alto padrão, apartamentos, terrenos e imóveis comerciais." />
          </Row>
        </Card>

        <Card title="Site público" eyebrow="Integração">
          <Row label="URL do site"><input className={inp} defaultValue="https://felipevasconcelos.com.br" /></Row>
          <Row label="Status">
            <div className="flex items-center gap-2 h-11">
              <span className="w-2 h-2 rounded-full bg-gold" />
              <span className="text-sm text-navy">Aguardando integração com painel</span>
            </div>
          </Row>
        </Card>

        <div className="flex justify-end gap-2">
          <button className="h-10 px-5 border border-border text-xs tracking-[0.1em] uppercase hover:border-navy">Cancelar</button>
          <button className="h-10 px-5 bg-navy text-white text-xs tracking-[0.1em] uppercase hover:bg-navy-mid">Salvar alterações</button>
        </div>
      </div>
    </>
  );
}

const inp = "w-full h-11 px-3 bg-background border border-input text-sm text-navy outline-none focus:border-gold transition-colors font-sans";

function Card({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <section className="bg-card border border-border">
      <header className="px-6 py-5 border-b border-border">
        <p className="eyebrow mb-1">{eyebrow}</p>
        <h2 className="text-lg text-navy">{title}</h2>
      </header>
      <div className="p-6 space-y-4">{children}</div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-3 md:items-center">
      <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}
