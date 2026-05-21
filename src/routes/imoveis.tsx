import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Topbar } from "@/components/admin/Topbar";
import { imoveisMock, formatBRL, type Imovel } from "@/lib/mock-data";
import { Plus, Edit2, Trash2, Star } from "lucide-react";

export const Route = createFileRoute("/imoveis")({ component: ImoveisPage });

const tabs = ["Todos", "Publicados", "Rascunhos", "Vendidos"] as const;

function ImoveisPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Todos");
  const filtered = imoveisMock.filter((i) =>
    tab === "Todos" ? true : i.status === tab.slice(0, -1) || (tab === "Publicados" && i.status === "Publicado") || (tab === "Rascunhos" && i.status === "Rascunho") || (tab === "Vendidos" && i.status === "Vendido")
  );

  return (
    <>
      <Topbar
        title="Imóveis"
        subtitle={`${imoveisMock.length} imóveis cadastrados`}
        action={
          <Link to="/imoveis/novo" className="h-10 px-5 bg-navy text-white text-xs tracking-[0.1em] uppercase flex items-center gap-2 hover:bg-navy-mid transition-colors">
            <Plus className="w-4 h-4" strokeWidth={1.5} /> Novo imóvel
          </Link>
        }
      />
      <div className="p-8 space-y-6">
        <div className="bg-card border border-border">
          <div className="flex border-b border-border px-2">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-6 py-4 text-xs uppercase tracking-[0.1em] border-b-2 -mb-px transition-colors ${
                  tab === t ? "border-gold text-navy" : "border-transparent text-muted-foreground hover:text-navy"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <table className="w-full">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground bg-muted/40">
                <th className="text-left font-normal px-6 py-3 w-10"></th>
                <th className="text-left font-normal px-6 py-3">Imóvel</th>
                <th className="text-left font-normal px-6 py-3">Tipo / Finalidade</th>
                <th className="text-left font-normal px-6 py-3">Localização</th>
                <th className="text-right font-normal px-6 py-3">Preço</th>
                <th className="text-left font-normal px-6 py-3">Status</th>
                <th className="text-right font-normal px-6 py-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((i) => (
                <ImovelRow key={i.id} imovel={i} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function ImovelRow({ imovel: i }: { imovel: Imovel }) {
  return (
    <tr className="border-t border-border hover:bg-muted/30 transition-colors">
      <td className="px-6 py-4">
        <Star className={`w-4 h-4 ${i.destaque ? "fill-gold text-gold" : "text-muted-foreground/40"}`} strokeWidth={1.5} />
      </td>
      <td className="px-6 py-4">
        <p className="font-display text-base text-navy">{i.titulo}</p>
        <p className="text-[11px] text-muted-foreground font-mono">{i.id} · {i.area}m² · {i.quartos > 0 ? `${i.quartos}Q` : "—"}</p>
      </td>
      <td className="px-6 py-4 text-sm">
        <p className="text-navy">{i.tipo}</p>
        <p className="text-[11px] uppercase tracking-wider text-gold">{i.finalidade}</p>
      </td>
      <td className="px-6 py-4 text-sm text-muted-foreground">{i.bairro}, {i.cidade}</td>
      <td className="px-6 py-4 text-right font-display text-lg text-navy">
        {formatBRL(i.preco)}
        {i.finalidade === "Locação" && <span className="text-[11px] text-muted-foreground font-sans">/mês</span>}
      </td>
      <td className="px-6 py-4">
        <span className={`inline-block text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 ${
          i.status === "Publicado" ? "bg-navy text-white" :
          i.status === "Vendido" ? "bg-gold text-navy" :
          "bg-muted text-muted-foreground border border-border"
        }`}>{i.status}</span>
      </td>
      <td className="px-6 py-4 text-right">
        <div className="inline-flex items-center gap-1">
          <Link to="/imoveis/novo" className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-navy hover:bg-muted transition-colors">
            <Edit2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          </Link>
          <button className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-muted transition-colors">
            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </td>
    </tr>
  );
}
