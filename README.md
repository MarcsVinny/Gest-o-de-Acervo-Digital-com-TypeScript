# 📖 Gestão de Acervo Digital com TypeScript

Sistema simplificado de gerenciamento de livros e empréstimos, desenvolvido como atividade prática da disciplina **Programação para Internet I** do IFPI - Campus Piripiri.

## 🎯 Objetivo

Aplicar conceitos de **tipagem estática** e **utilitários TypeScript** para criar um sistema funcional de gerenciamento de acervo, demonstrando:

- Union Types
- Inferência de tipos
- Utilitários: `Partial<T>`, `Omit<T>`, `Record<K, V>`
- Organização modular de código

## 🚀 Funcionalidades

- **Acervo Completo**: Visualização de todos os livros cadastrados
- **Busca por Código**: Localização de livros específicos por ID
- **Atualização Parcial**: Modificação de informações dos livros
- **Catálogo Público**: Visualização simplificada sem dados internos
- **Organização por Categoria**: Livros agrupados por área de conhecimento

## 🛠️ Tecnologias

- **TypeScript** - Tipagem estática e segurança de tipos
- **HTML5** - Estrutura da interface
- **CSS3** - Estilização responsiva
- **Parcel** - Bundler para desenvolvimento

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/MarcsVinny/Gest-o-de-Acervo-Digital-com-TypeScript.git

# Entre no diretório
cd Gest-o-de-Acervo-Digital-com-TypeScript

# Instale as dependências
npm install

# Execute o projeto
npm start
```

O projeto estará disponível em `http://localhost:1234`

## 📂 Estrutura do Projeto

```
acervo-digital/
├── src/
│   ├── types.ts      # Interfaces e tipos TypeScript
│   ├── dados.ts      # Mock de dados (acervo)
│   ├── funcoes.ts    # Funções principais do sistema
│   └── main.ts       # Lógica da interface e eventos
├── index.html        # Estrutura HTML
├── style.css         # Estilos da aplicação
├── package.json      # Dependências e scripts
└── tsconfig.json     # Configuração do TypeScript
```

## 💡 Conceitos Aplicados

### Union Types
```typescript
interface Livro {
  id: number | string;  // Aceita números ou strings
  // ...
}
```

### Partial<T>
```typescript
function atualizarLivro(id: number | string, alteracoes: Partial<Livro>) {
  // Permite atualizar apenas campos específicos
}
```

### Omit<T, K>
```typescript
type LivroResumo = Omit<Livro, "id" | "disponivel">;
// Remove campos sensíveis para visualização pública
```

### Record<K, V>
```typescript
function mapearPorCategoria(): Record<Categoria, LivroResumo[]> {
  // Mapeia categorias para arrays de livros
}
```

## 👨‍💻 Autor

**Marcos Vinícius**  
IFPI - Campus Piripiri  
Programação para Internet I

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais.
