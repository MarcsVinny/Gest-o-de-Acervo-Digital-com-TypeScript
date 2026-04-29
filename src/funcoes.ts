import { acervo } from "./dados";
import { Livro, LivroResumo, Categoria } from "./types";

// =============================================
// FUNÇÃO 1: buscarPorId
// Recebe um id (Union Type: number | string)
// Retorna um Livro ou undefined (TS infere o retorno)
// =============================================
export function buscarPorId(id: number | string): Livro | undefined {
  return acervo.find((livro) => livro.id === id);
}

// =============================================
// FUNÇÃO 2: atualizarLivro
// Usa Partial<Livro> para aceitar só os campos que mudam
// =============================================
export function atualizarLivro(
  id: number | string,
  alteracoes: Partial<Livro>
): Livro | undefined {
  const index = acervo.findIndex((livro) => livro.id === id);

  if (index === -1) {
    console.log(`Livro com id ${id} não encontrado.`);
    return undefined;
  }

  // Junta o livro original com as alterações enviadas
  acervo[index] = { ...acervo[index], ...alteracoes };
  return acervo[index];
}

// =============================================
// FUNÇÃO 3: gerarResumos
// Converte o acervo para LivroResumo (sem id e disponivel)
// =============================================
export function gerarResumos(): LivroResumo[] {
  return acervo.map((livro) => {
    // Desestruturação: pega id e disponivel e descarta, o resto fica em resumo
    const { id, disponivel, ...resumo } = livro;
    return resumo;
  });
}

// =============================================
// FUNÇÃO 4: mapearPorCategoria
// Usa Record para mapear categorias → array de LivroResumo
// =============================================
export function mapearPorCategoria(): Record<Categoria, LivroResumo[]> {
  // Inicia o objeto com cada categoria vazia
  const mapa: Record<Categoria, LivroResumo[]> = {
    Programação: [],
    Ficção: [],
    Design: [],
    Outros: [],
  };

  const resumos = gerarResumos();

  resumos.forEach((livro) => {
    livro.tags.forEach((tag) => {
      if (tag in mapa) {
        // O "as Categoria" faz o cast pois já verificamos que a tag é uma chave válida
        mapa[tag as Categoria].push(livro);
      }
    });
  });

  return mapa;
}
