import { Livro } from "./types";

// =============================================
// MOCK DE DADOS - Simulando um banco de dados
// =============================================

export let acervo: Livro[] = [
  {
    id: 1,
    titulo: "TypeScript: O Guia Completo",
    autor: "Boris Cherny",
    anoPublicacao: 2019,
    disponivel: true,
    tags: ["Programação", "TypeScript", "JavaScript"],
  },
  {
    id: 2,
    titulo: "Clean Code",
    autor: "Robert C. Martin",
    anoPublicacao: 2008,
    disponivel: false,
    tags: ["Programação", "Boas Práticas"],
  },
  {
    id: "LV-003",
    titulo: "1984",
    autor: "George Orwell",
    anoPublicacao: 1949,
    disponivel: true,
    tags: ["Ficção", "Distopia"],
  },
  {
    id: "LV-004",
    titulo: "Design para Quem Não é Designer",
    autor: "Robin Williams",
    anoPublicacao: 2006,
    disponivel: true,
    tags: ["Design", "Comunicação Visual"],
  },
];
