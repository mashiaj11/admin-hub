import { createFileRoute } from "@tanstack/react-router";
import { Topbar } from "@/components/admin/Topbar";
import { leadsMock } from "@/lib/mock-data";

export const Route = createFileRoute("/clientes")({ component: ClientesPage });

function ClientesPage() {
  return (
    <>
      <Topbar title="Clientes" subtitle="Base de contatos da sua corretora" />
      <div className="p-8">
        <div className="bg-card border border-border">
          <table className="w-full">
            <thead>
              <tr className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground bg-muted/40">
                <th className="text-left font-normal px-6 py-3">Nome</th>
                <th className="text-left font-normal px-6 py-3">Contato</th>
                <th className="text-left font-normal px-6 py-3">Último interesse</th>
                <th className="text-left font-normal px-6 py-3">Origem</th>
                <th className="text-left font-normal px-6 py-3">Cadastro</th>
              </tr>
            </thead>
            <tbody>
              {leadsMock.map((l) => (
                <tr key={l.id} className="border-t border-border hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-navy text-white flex items-center justify-center text-xs font-display">
                        {l.nome.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <p className="font-display text-navy">{l.nome}</p>
                        <p className="text-[11px] text-muted-foreground font-mono">{l.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <p className="text-navy">{l.telefone}</p>
                    <p className="text-[11px] text-muted-foreground">{l.email}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground italic font-display">
                    {l.imovelTitulo ?? "—"}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] uppercase tracking-[0.12em] text-gold">{l.origem}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(l.criadoEm).toLocaleDateString("pt-BR")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
