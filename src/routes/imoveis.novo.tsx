import { createFileRoute, Link } from "@tanstack/react-router";
import { Topbar } from "@/components/admin/Topbar";
import { ArrowLeft, Upload, X } from "lucide-react";

export const Route = createFileRoute("/imoveis/novo")({ component: NovoImovel });

function NovoImovel() {
  return (
    <>
      <Topbar
        title="Novo imóvel"
        subtitle="Cadastre um novo anúncio no portfólio"
        action={
          <div className="flex items-center gap-2">
            <Link to="/imoveis" className="h-10 px-5 border border-border text-xs tracking-[0.1em] uppercase flex items-center gap-2 hover:border-navy transition-colors">
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} /> Voltar
            </Link>
            <button className="h-10 px-5 border border-border text-xs tracking-[0.1em] uppercase hover:border-navy">Salvar rascunho</button>
            <button className="h-10 px-5 bg-gold text-navy text-xs tracking-[0.1em] uppercase hover:bg-gold-light transition-colors">Publicar</button>
          </div>
        }
      />
      <div className="p-8">
        <form className="grid grid-cols-1 xl:grid-cols-3 gap-6 max-w-[1400px]">
          <div className="xl:col-span-2 space-y-6">
            <FormCard title="Informações principais" eyebrow="Etapa 01">
              <Field label="Título do anúncio">
                <input className={inputCls} placeholder="Ex: Casa alto padrão na Aldeia" />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Tipo">
                  <select className={inputCls}>
                    <option>Casa</option><option>Apartamento</option><option>Terreno</option><option>Comercial</option>
                  </select>
                </Field>
                <Field label="Finalidade">
                  <select className={inputCls}><option>Venda</option><option>Locação</option></select>
                </Field>
              </div>
              <Field label="Descrição">
                <textarea rows={5} className={inputCls} placeholder="Descrição completa do imóvel…" />
              </Field>
            </FormCard>

            <FormCard title="Especificações" eyebrow="Etapa 02">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Field label="Quartos"><input type="number" className={inputCls} defaultValue={0} /></Field>
                <Field label="Banheiros"><input type="number" className={inputCls} defaultValue={0} /></Field>
                <Field label="Vagas"><input type="number" className={inputCls} defaultValue={0} /></Field>
                <Field label="Área (m²)"><input type="number" className={inputCls} defaultValue={0} /></Field>
              </div>
              <Field label="Preço (R$)">
                <input type="number" className={inputCls} placeholder="0,00" />
              </Field>
            </FormCard>

            <FormCard title="Localização" eyebrow="Etapa 03">
              <Field label="Endereço"><input className={inputCls} placeholder="Rua, número" /></Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Bairro"><input className={inputCls} placeholder="Aldeia" /></Field>
                <Field label="Cidade"><input className={inputCls} defaultValue="Santarém" /></Field>
              </div>
            </FormCard>
          </div>

          <div className="space-y-6">
            <FormCard title="Fotos" eyebrow="Mídia">
              <div className="border border-dashed border-border bg-muted/30 aspect-video flex flex-col items-center justify-center text-center p-6 hover:border-gold transition-colors cursor-pointer">
                <Upload className="w-6 h-6 text-muted-foreground mb-2" strokeWidth={1.5} />
                <p className="text-sm text-navy">Arraste fotos aqui</p>
                <p className="text-[11px] text-muted-foreground mt-1">ou clique para selecionar</p>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-3">
                {[1, 2].map((n) => (
                  <div key={n} className="aspect-square bg-gradient-to-br from-navy to-navy-light relative group">
                    <button type="button" className="absolute top-1 right-1 w-5 h-5 bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </FormCard>

            <FormCard title="Publicação" eyebrow="Configurações">
              <Field label="Status">
                <select className={inputCls}><option>Rascunho</option><option>Publicado</option><option>Vendido</option></select>
              </Field>
              <label className="flex items-center gap-3 py-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-gold" />
                <span className="text-sm text-navy">Marcar como destaque</span>
              </label>
              <label className="flex items-center gap-3 py-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-gold" defaultChecked />
                <span className="text-sm text-navy">Exibir no site público</span>
              </label>
            </FormCard>
          </div>
        </form>
      </div>
    </>
  );
}

const inputCls =
  "w-full h-11 px-3 bg-background border border-input text-sm text-navy outline-none focus:border-gold transition-colors font-sans";

function FormCard({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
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

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-2">{label}</span>
      {children}
    </label>
  );
}
