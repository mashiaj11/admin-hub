import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/admin/Topbar";
import { leadsMock, type Lead } from "@/lib/mock-data";
import { Phone, Mail, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/leads")({ component: LeadsPage });

const colunas: Lead["status"][] = ["Novo", "Em contato", "Negociando", "Fechado", "Perdido"];

function LeadsPage() {
  return (
    <>
      <Topbar
        title="Leads"
        subtitle={`${leadsMock.length} contatos no pipeline`}
        action={
          <button className="h-10 px-5 bg-navy text-white text-xs tracking-[0.1em] uppercase hover:bg-navy-mid transition-colors">
            Exportar CSV
          </button>
        }
      />
      <div className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
          {colunas.map((col) => {
            const items = leadsMock.filter((l) => l.status === col);
            return (
              <div key={col} className="bg-muted/40 border border-border min-h-[400px]">
                <div className="px-4 py-3 flex items-center justify-between border-b border-border bg-card">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-navy">{col}</p>
                  <span className="text-[10px] text-muted-foreground">{items.length}</span>
                </div>
                <div className="p-3 space-y-3">
                  {items.map((l) => <LeadCard key={l.id} lead={l} />)}
                  {items.length === 0 && (
                    <p className="text-[11px] text-muted-foreground text-center py-8">Vazio</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function LeadCard({ lead }: { lead: Lead }) {
  return (
    <div className="bg-card border border-border p-4 hover:border-gold transition-colors cursor-pointer">
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="font-medium text-sm text-navy">{lead.nome}</p>
        <span className="text-[9px] uppercase tracking-[0.1em] text-gold whitespace-nowrap">{lead.origem}</span>
      </div>
      {lead.imovelTitulo && (
        <p className="text-[11px] text-muted-foreground italic mb-3 font-display">{lead.imovelTitulo}</p>
      )}
      <p className="text-xs text-foreground/80 line-clamp-2 mb-3">{lead.mensagem}</p>
      <div className="flex items-center gap-2 pt-3 border-t border-border">
        <a href={`tel:${lead.telefone}`} className="w-7 h-7 flex items-center justify-center bg-muted hover:bg-navy hover:text-white transition-colors" aria-label="Ligar">
          <Phone className="w-3 h-3" strokeWidth={1.5} />
        </a>
        <a href={`mailto:${lead.email}`} className="w-7 h-7 flex items-center justify-center bg-muted hover:bg-navy hover:text-white transition-colors" aria-label="E-mail">
          <Mail className="w-3 h-3" strokeWidth={1.5} />
        </a>
        <a href={`https://wa.me/55${lead.telefone.replace(/\D/g, "")}`} target="_blank" className="w-7 h-7 flex items-center justify-center bg-muted hover:bg-[#25D366] hover:text-white transition-colors" aria-label="WhatsApp">
          <MessageCircle className="w-3 h-3" strokeWidth={1.5} />
        </a>
        <span className="ml-auto text-[10px] text-muted-foreground">{new Date(lead.criadoEm).toLocaleDateString("pt-BR")}</span>
      </div>
    </div>
  );
}
