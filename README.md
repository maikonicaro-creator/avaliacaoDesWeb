# API Client - Casas

CRUD (listar, gravar, alterar, excluir) do recurso **casa** (`id`, `endereco`, `numero`)
usando Next.js, React, Tailwind CSS e shadcn/ui, consumindo o [MockAPI](https://mockapi.io/).

## Configuração do MockAPI
1. Crie um projeto em mockapi.io e um recurso chamado `casa` com os campos `endereco` (string) e `numero` (string).
2. Copie a URL base do projeto (ex.: `https://abc123.mockapi.io`).
3. `cp .env.example .env.local` e preencha `NEXT_PUBLIC_API_URL`.

## Rodando
```bash
npm install
npm run dev
```

## Deploy (Vercel)
Importe o repositório na Vercel e defina a variável `NEXT_PUBLIC_API_URL` em Settings > Environment Variables.
