# Central de Jogos

Aplicação web estática com Bingo de 75 pedras e ficha digital do Detetive. Funciona no navegador, sem conta, backend ou dependências.

## Recursos

- Portal responsivo e rotas independentes.
- Sorteador sem repetição, painel, histórico, voz opcional em pt-BR, tela cheia e reinício confirmado.
- Cartela válida 5 × 5, espaço livre, marcação por toque e indicação de linhas, colunas, diagonais ou cartela cheia.
- Ficha Detetive original preservada: quatro estados, anotações e limpeza confirmada.
- Persistência separada via `localStorage`.

## Executar

Abra `index.html` ou rode `python3 -m http.server 8000` e acesse `http://localhost:8000`. Não há instalação ou build.

## Publicar

- **GitHub Pages:** em Settings → Pages, publique a raiz da branch principal. As rotas hash funcionam em subdiretórios e após recarregar.
- **Vercel:** importe o repositório, selecione Other e deixe build e pasta de saída vazios.

Os dados ficam apenas no navegador. Limpar os dados do site remove o progresso.
