// =============================================
// TIPOS E INTERFACES
// =============================================

// Interface principal com Union Type no id (pode ser número ou string)
export interface Livro {
  id: number | string;
  titulo: string;
  autor: string;
  anoPublicacao: number;
  disponivel: boolean;
  tags: string[];
}

// Utilitário Omit: remove id e disponivel para exibição pública
export type LivroResumo = Omit<Livro, "id" | "disponivel">;

// União das categorias possíveis
export type Categoria = "Programação" | "Ficção" | "Design" | "Outros";
