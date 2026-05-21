import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/logo-branca.png";

export const Route = createFileRoute("/login")({ component: LoginPage });

function LoginPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <aside className="hidden lg:flex flex-col justify-between p-12 bg-navy text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "repeating-linear-gradient(45deg,#fff 0,#fff 1px,transparent 0,transparent 50%)", backgroundSize: "24px 24px" }}
        />
        <div
          className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, oklch(0.76 0.10 80 / 0.15), transparent 70%)" }}
        />
        <img src={logo} alt="Felipe Vasconcelos" className="h-12 w-auto object-contain relative" />
        <div className="relative max-w-md">
          <p className="eyebrow mb-3">Painel administrativo</p>
          <h2 className="font-display text-5xl leading-tight font-light">
            Gerencie seu <em className="text-gold-light not-italic font-display italic">portfólio</em> de imóveis em Santarém.
          </h2>
          <div className="gold-line mt-6" />
        </div>
        <p className="text-[11px] uppercase tracking-[0.15em] text-white/40 relative">CRECI 12345-PA · Santarém, Pará</p>
      </aside>

      <main className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <p className="eyebrow mb-2">Acessar painel</p>
          <h1 className="font-display text-4xl text-navy mb-2">Bem-vindo de volta</h1>
          <p className="text-sm text-muted-foreground mb-10">Entre com suas credenciais para continuar.</p>

          <form className="space-y-5">
            <label className="block">
              <span className="block text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-2">E-mail</span>
              <input type="email" className="w-full h-12 px-3 bg-background border border-input text-sm outline-none focus:border-gold transition-colors" placeholder="seu@email.com" />
            </label>
            <label className="block">
              <span className="block text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-2">Senha</span>
              <input type="password" className="w-full h-12 px-3 bg-background border border-input text-sm outline-none focus:border-gold transition-colors" placeholder="••••••••" />
            </label>

            <Link to="/" className="block text-center h-12 leading-[3rem] bg-navy text-white text-xs tracking-[0.1em] uppercase hover:bg-navy-mid transition-colors">
              Entrar
            </Link>
          </form>

          <p className="text-[11px] text-muted-foreground mt-8 text-center">
            Esqueceu a senha? <a href="#" className="text-navy hover:text-gold">Recuperar acesso</a>
          </p>
        </div>
      </main>
    </div>
  );
}
