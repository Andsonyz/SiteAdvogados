# Verificações

## SEO e apresentação — 06/12/2026

- Build, verificação de tipos e `npm run test:seo`: aprovados. Conteúdo estático por rota, metadados únicos, canônicos, política de indexação, sitemap e dimensões das imagens conferidos.
- Versões de produção locais verificadas em Chromium e Firefox: celular (390 px), desktop (1440 px), JavaScript ativo e desativado, títulos, ícones, canônicos e navegação. Portfólio também nos temas claro e escuro. Capturas locais em `.verification/seo/` (não versionadas).
- Cartões de 1200 × 630 e ícones revisados visualmente. A foto original da Iara tem 1050 × 1498; o retrato de busca usa essa resolução, sem ampliação artificial. O cartão do portfólio existente foi preservado por já ter tamanho e qualidade adequados.
- WebKit não executado: faltam libgtk-4, libgraphene, libharfbuzz-icu, libmanette, libhyphen e libGLESv2 no ambiente. O instalador de pacotes do Cloud não está disponível; Chromium e Firefox funcionaram.
- O domínio da Iara retornou HTTP 200 nesta sessão. A consulta `site:` dos dois domínios oficiais não trouxe resultados na fonte disponível; isso não comprova ausência em todos os buscadores e não permite afirmar como as miniaturas aparecem em cada serviço.
- Não foram realizadas publicação em produção, verificação de propriedade no Google/Bing ou solicitação de reindexação. Redirecionamento www do Cloudflare está preparado em `_redirects`; deve ser verificado após a publicação. Status HTTP 404 da hospedagem também depende da validação após publicar; Vite preview não representa esse comportamento fielmente.
- Testes de marca (3) e runtime (4): aprovados. Verificação da produção em Chromium/Firefox aprovada; os testes de navegação e site também foram executados em Chromium, com a expectativa de título ajustada para identificar a demonstração.
- Domínio da demonstração pendente por solicitação do proprietário. `noindex` permanece ativo; cartão com URLs absolutas depende do preenchimento de `origin`.

Nos testes Chromium de navegação/site da demonstração: 34 passaram na execução conjunta; a expectativa do título foi atualizada para incluir “Demonstração de site” e passou isoladamente. Um teste desktop encontrou conflito de arquivos de trace entre execuções simultâneas; a repetição isolada passou.
