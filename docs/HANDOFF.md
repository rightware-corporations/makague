# Handoff · fundação do frontend

## Decisões
- Uma aplicação e um repositório para as jornadas; as montras de trabalho não são a fonte do código.
- Catálogo inicial é conteúdo de referência tipado, substituível. Nada depende de ligação ao Drive ou Instagram.
- O 3D carrega apenas ao activar a vista. Usar ilustração em modo leve e renderização de geometria via Canvas2D quando WebGL2 estiver indisponível.
- O pedido é real enquanto ficheiro produzido localmente, não é uma encomenda: não há API, preço, contas, pagamento nem envio. As quantidades e configurações ficam no dispositivo; as notas não são persistidas.
- Tirar o `noindex` e configurar os metadados/SEO do lançamento só depois de aprovar conteúdo e alojamento.

## Evolução
1. Substituir referências por catálogo, tipografia, logotipo e fotografias aprovados. Manter os originais privados até haver autorização de publicação.
2. Mapear num GLB autorizado o material `FABRIC` e as malhas de gola clássica/mandarim, bolso e posições do bordado. `motor.js` suporta leitura de GLB e cor; para variantes, o importador precisa mapear os grupos para a interface `setParts`. Calibrar vistas no modelo final; validar WebGL em iOS/Android.
3. Ligar a solicitação a uma API quando o contrato e os dados de contacto estiverem aprovados. Preservar validação no servidor e distinguir rascunho local de pedido aceite.
4. Preparar domínio, revisão de acessibilidade e QA em dispositivos físicos antes de publicar.

## Verificar
`npm ci && npm run check`. No navegador: filtrar a colecção, abrir uma ficha, adicionar; depois activar o 360°, experimentar gola, bolso e bordado, adicionar ao orçamento, actualizar quantidades e descarregar. Recarregar a página para verificar persistência.
