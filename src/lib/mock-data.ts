export type Imovel = {
  id: string;
  titulo: string;
  tipo: "Casa" | "Apartamento" | "Terreno" | "Comercial";
  finalidade: "Venda" | "Locação";
  bairro: string;
  cidade: string;
  preco: number;
  quartos: number;
  banheiros: number;
  vagas: number;
  area: number;
  status: "Publicado" | "Rascunho" | "Vendido";
  destaque: boolean;
  criadoEm: string;
};

export type Lead = {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  imovelId?: string;
  imovelTitulo?: string;
  mensagem: string;
  origem: "WhatsApp" | "Formulário" | "Ligação";
  status: "Novo" | "Em contato" | "Negociando" | "Fechado" | "Perdido";
  criadoEm: string;
};

export const imoveisMock: Imovel[] = [
  { id: "IM-1042", titulo: "Casa alto padrão na Aldeia", tipo: "Casa", finalidade: "Venda", bairro: "Aldeia", cidade: "Santarém", preco: 1250000, quartos: 4, banheiros: 5, vagas: 3, area: 380, status: "Publicado", destaque: true, criadoEm: "2025-05-12" },
  { id: "IM-1041", titulo: "Apartamento vista rio Tapajós", tipo: "Apartamento", finalidade: "Venda", bairro: "Centro", cidade: "Santarém", preco: 780000, quartos: 3, banheiros: 2, vagas: 2, area: 142, status: "Publicado", destaque: true, criadoEm: "2025-05-09" },
  { id: "IM-1040", titulo: "Terreno comercial Av. Cuiabá", tipo: "Terreno", finalidade: "Venda", bairro: "Liberdade", cidade: "Santarém", preco: 540000, quartos: 0, banheiros: 0, vagas: 0, area: 800, status: "Publicado", destaque: false, criadoEm: "2025-05-04" },
  { id: "IM-1039", titulo: "Sala comercial Centro Empresarial", tipo: "Comercial", finalidade: "Locação", bairro: "Centro", cidade: "Santarém", preco: 4500, quartos: 0, banheiros: 1, vagas: 1, area: 64, status: "Publicado", destaque: false, criadoEm: "2025-04-28" },
  { id: "IM-1038", titulo: "Casa 3 suítes Maracanã", tipo: "Casa", finalidade: "Locação", bairro: "Maracanã", cidade: "Santarém", preco: 6800, quartos: 3, banheiros: 4, vagas: 2, area: 220, status: "Rascunho", destaque: false, criadoEm: "2025-04-22" },
  { id: "IM-1037", titulo: "Apartamento 2Q Diamantino", tipo: "Apartamento", finalidade: "Venda", bairro: "Diamantino", cidade: "Santarém", preco: 420000, quartos: 2, banheiros: 2, vagas: 1, area: 78, status: "Vendido", destaque: false, criadoEm: "2025-04-10" },
];

export const leadsMock: Lead[] = [
  { id: "LD-301", nome: "Marina Costa", telefone: "(93) 99182-4410", email: "marina.costa@email.com", imovelId: "IM-1042", imovelTitulo: "Casa alto padrão na Aldeia", mensagem: "Tenho interesse em agendar uma visita no fim de semana.", origem: "WhatsApp", status: "Novo", criadoEm: "2025-05-20" },
  { id: "LD-300", nome: "Rafael Almeida", telefone: "(93) 98821-0033", email: "rafael@empresa.com.br", imovelId: "IM-1039", imovelTitulo: "Sala comercial Centro Empresarial", mensagem: "Quero negociar o valor do aluguel.", origem: "Formulário", status: "Em contato", criadoEm: "2025-05-19" },
  { id: "LD-299", nome: "Camila Pereira", telefone: "(93) 99404-7712", email: "camila.p@email.com", imovelId: "IM-1041", imovelTitulo: "Apartamento vista rio Tapajós", mensagem: "Aceita financiamento Caixa?", origem: "WhatsApp", status: "Negociando", criadoEm: "2025-05-18" },
  { id: "LD-298", nome: "João Henrique", telefone: "(93) 99110-2288", email: "joao.h@email.com", mensagem: "Procuro terreno na zona sul, até 600 mil.", origem: "Ligação", status: "Novo", criadoEm: "2025-05-17" },
  { id: "LD-297", nome: "Letícia Souza", telefone: "(93) 98700-5544", email: "leticia@email.com", imovelId: "IM-1037", imovelTitulo: "Apartamento 2Q Diamantino", mensagem: "Fechei outro imóvel, obrigada.", origem: "WhatsApp", status: "Perdido", criadoEm: "2025-05-15" },
];

export const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
