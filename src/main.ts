import { acervo } from "./dados";
import {
  buscarPorId,
  atualizarLivro,
  gerarResumos,
  mapearPorCategoria,
} from "./funcoes";

// ============================================================
// HELPERS
// ============================================================

function tagBadge(texto: string): string {
  return `<span class="tag">${texto}</span>`;
}

// ============================================================
// SEÇÃO 1 — Acervo completo
// ============================================================

function renderAcervo(): void {
  const lista = document.getElementById("lista-acervo")!;
  lista.innerHTML = acervo
    .map(
      (livro) => `
      <div class="livro ${livro.disponivel ? "" : "indisponivel"}">
        <strong>${livro.titulo}</strong>
        <span class="autor">— ${livro.autor} (${livro.anoPublicacao})</span>
        <span class="status">${livro.disponivel ? "✅ Disponível" : "❌ Emprestado"}</span>
        <small>ID: <code>${livro.id}</code></small>
        <div class="tags">${livro.tags.map(tagBadge).join("")}</div>
      </div>`
    )
    .join("");
}

// ============================================================
// SEÇÃO 2 — Buscar por ID (interativo)
// ============================================================

function setupBusca(): void {
  const btn = document.getElementById("btn-buscar")!;
  const input = document.getElementById("input-busca") as HTMLInputElement;
  const resultado = document.getElementById("resultado-busca")!;

  btn.addEventListener("click", () => {
    const valor = input.value.trim();
    if (!valor) {
      resultado.innerHTML = `<div class="msg erro">Digite um código para buscar.</div>`;
      return;
    }

    // Tenta como número primeiro, depois como string
    const idNum = Number(valor);
    const id: number | string = isNaN(idNum) ? valor : idNum;

    const livro = buscarPorId(id);

    if (livro) {
      resultado.innerHTML = `
        <div class="livro">
          <strong>${livro.titulo}</strong>
          <span class="autor">— ${livro.autor} (${livro.anoPublicacao})</span>
          <span class="status">${livro.disponivel ? "✅ Disponível" : "❌ Emprestado"}</span>
          <small>ID: <code>${livro.id}</code></small>
          <div class="tags">${livro.tags.map(tagBadge).join("")}</div>
        </div>`;
    } else {
      resultado.innerHTML = `<div class="msg erro">❌ Nenhum livro encontrado com o código: <code>${id}</code></div>`;
    }
  });
}

// ============================================================
// SEÇÃO 3 — Atualizar livro (Partial<Livro>)
// ============================================================

function setupAtualizacao(): void {
  const btn = document.getElementById("btn-atualizar")!;
  const inputId = document.getElementById("upd-id") as HTMLInputElement;
  const inputTitulo = document.getElementById("upd-titulo") as HTMLInputElement;
  const inputDisp = document.getElementById("upd-disponivel") as HTMLSelectElement;
  const resultado = document.getElementById("resultado-atualizacao")!;

  btn.addEventListener("click", () => {
    const valor = inputId.value.trim();
    if (!valor) {
      resultado.innerHTML = `<div class="msg erro">Informe o código do livro.</div>`;
      return;
    }

    const idNum = Number(valor);
    const id: number | string = isNaN(idNum) ? valor : idNum;

    // Monta apenas os campos preenchidos — isso é o Partial<Livro> em ação
    const alteracoes: { titulo?: string; disponivel?: boolean } = {};

    if (inputTitulo.value.trim()) {
      alteracoes.titulo = inputTitulo.value.trim();
    }
    if (inputDisp.value !== "") {
      alteracoes.disponivel = inputDisp.value === "true";
    }

    const atualizado = atualizarLivro(id, alteracoes);

    if (atualizado) {
      resultado.innerHTML = `
        <div class="msg ok">✅ Livro atualizado com sucesso!</div>
        <div class="livro">
          <strong>${atualizado.titulo}</strong>
          <span class="autor">— ${atualizado.autor}</span>
          <span class="status">${atualizado.disponivel ? "✅ Disponível" : "❌ Emprestado"}</span>
        </div>`;
      renderAcervo(); // Atualiza a lista principal para refletir a mudança
      inputTitulo.value = "";
      inputDisp.value = "";
    } else {
      resultado.innerHTML = `<div class="msg erro">❌ Livro com código <code>${id}</code> não encontrado.</div>`;
    }
  });
}

// ============================================================
// SEÇÃO 4 — Lista pública com LivroResumo (Omit)
// ============================================================

function renderResumos(): void {
  const lista = document.getElementById("lista-resumos")!;
  const resumos = gerarResumos();

  lista.innerHTML = resumos
    .map(
      (r) => `
      <div class="livro">
        <strong>${r.titulo}</strong>
        <span class="autor">— ${r.autor} (${r.anoPublicacao})</span>
        <div class="tags">${r.tags.map(tagBadge).join("")}</div>
      </div>`
    )
    .join("");
}

// ============================================================
// SEÇÃO 5 — Categorias com Record
// ============================================================

function renderCategorias(): void {
  const container = document.getElementById("lista-categorias")!;
  const mapa = mapearPorCategoria();

  container.innerHTML = (Object.keys(mapa) as Array<keyof typeof mapa>)
    .filter((cat) => mapa[cat].length > 0)
    .map(
      (cat) => `
      <div class="categoria">
        <strong>📂 ${cat}</strong>
        <ul>${mapa[cat].map((l) => `<li>${l.titulo}</li>`).join("")}</ul>
      </div>`
    )
    .join("");
}

// ============================================================
// INICIALIZA TUDO
// ============================================================

renderAcervo();
setupBusca();
setupAtualizacao();
renderResumos();
renderCategorias();
