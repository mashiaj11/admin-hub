import { createFileRoute, Link } from "@tanstack/react-router";
import { Topbar } from "@/components/admin/Topbar";
import { imoveisMock, leadsMock, formatBRL } from "@/lib/mock-data";
import { TrendingUp, Home, MessageSquare, Eye, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/")({ component: Dashboard });

const stats = [
  { label: "Imóveis ativos", value: "42", delta: "+3 este mês", icon: Home },
  { label: "Leads no mês", value: "128", delta: "+18% vs. abril", icon: MessageSquare },
  { label: "Visitas agendadas", value: "24", delta: "8 esta semana", icon: Eye },
  { label: "VGV em negociação", value: "R$ 6,4M", delta: "+2 propostas", icon: TrendingUp },
];

function Dashboard() {
  const recentes = imoveisMock.slice(0, 4);
  const novosLeads = leadsMock.slice(0, 4);

  return (
    <>
      <Topbar title="Visão geral" subtitle="Resumo do seu portfólio e atividade comercial" />
      <div className="p-8 space-y-8">
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {stats.map((s) => (
            <div key={s.label} className="bg-card border border-border p-6 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gold/0 group-hover:bg-gold transition-colors" />
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[11px] tracking-[0.15em] uppercase text-muted-foreground">{s.label}</p>
                  <p className="font-display text-4xl text-navy mt-3">{s.value}</p>
                  <p className="text-[11px] text-gold mt-2 tracking-wide">{s.delta}</p>
                </div>
                <div className="w-10 h-10 bg-navy/5 flex items-center justify-center text-navy">
                  <s.icon className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 bg-card border border-border">
            <header className="p-6 flex items-center justify-between border-b border-border">
              <div>
                <p className="eyebrow mb-1">Portfólio</p>
                <h2 className="text-xl text-navy">Imóveis recentes</h2>
              </div>
              <Link to="/imoveis" className="text-xs uppercase tracking-[0.1em] text-navy hover:text-gold flex items-center gap-1">
                Ver todos <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </header>
            <table className="w-full">
              <thead>
                <tr className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
                  <th className="text-left font-normal px-6 py-3">Imóvel</th>
                  <th className="text-left font-normal px-6 py-3">Tipo</th>
                  <th className="text-right font-normal px-6 py-3">Preço</th>
                  <th className="text-left font-normal px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentes.map((i) => (
                  <tr key={i.id} className="border-t border-border hover:bg-muted/40 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-display text-base text-navy">{i.titulo}</p>
                      <p className="text-[11px] text-muted-foreground">{i.bairro}, {i.cidade}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{i.tipo}</td>
                    <td className="px-6 py-4 text-right font-display text-navy">{formatBRL(i.preco)}</td>
                    <td className="px-6 py-4"><StatusBadge status={i.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-card border border-border">
            <header className="p-6 border-b border-border">
              <p className="eyebrow mb-1">Pipeline</p>
              <h2 className="text-xl text-navy">Novos leads</h2>
            </header>
            <ul>
              {novosLeads.map((l) => (
                <li key={l.id} className="px-6 py-4 border-t border-border first:border-t-0 hover:bg-muted/40">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-sm text-navy truncate">{l.nome}</p>
                      <p className="text-[11px] text-muted-foreground truncate">{l.imovelTitulo ?? "Sem imóvel vinculado"}</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-gold whitespace-nowrap">{l.origem}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Publicado: "bg-navy text-white",
    Rascunho: "bg-muted text-muted-foreground border border-border",
    Vendido: "bg-gold text-navy",
  };
  return (
    <span className={`inline-block text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 ${map[status] ?? "bg-muted"}`}>
      {status}
    </span>
  );
}
