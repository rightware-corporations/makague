# MAKAGUE

Frontend do atelier, desenvolvido pela RIGHTWARE com React, TypeScript, Vite, React Router e Three.js. Este repositório público admite apenas código e conteúdo de referência não confidencial; não guardar aqui materiais internos, fotografias de clientes, ficheiros de marca não autorizados ou credenciais.

## Arranque

Node 24 LTS recomendado (ver `.nvmrc`).

```sh
npm ci
npm run dev
npm run check
npm run preview
```

O build de produção fica em `dist/`. O alojamento deve reencaminhar rotas HTML desconhecidas para `index.html`, mas servir os ficheiros de `assets/` directamente. O preview do Vite é para verificação local, não para alojamento de produção.

## Rotas

| Rota | Experiência |
|---|---|
| `/` | Abertura e entrada nas colecções |
| `/atelier` | Percurso de consulta |
| `/coleccoes` | Catálogo com pesquisa e filtros na URL |
| `/coleccoes/:peca` | Ficha e adição ao orçamento |
| `/estudio` | Configuração do polo com vista leve e 360° opcional |
| `/orcamento` | Selecção local, quantidades, revisão e ficheiro de pedido |

## Estrutura

- `src/app`: navegação, ecrãs editoriais e contexto de selecção.
- `src/features`: catálogo, estúdio e orçamento.
- `src/domain`: tipos, validação e geração da ficha de pedido.
- `src/infrastructure`: armazenamento local versionado.
- `src/components` e `src/styles`: elementos reutilizáveis e sistema visual.
- `tests`: testes de domínio. Ver [handoff](docs/HANDOFF.md).

Não há backend, pagamentos nem envio de pedidos. As ilustrações e o modelo procedural são referências de integração, sem afirmações de stock, preço ou fidelidade à peça real. Nenhum dado do atelier foi importado para o repositório público.
