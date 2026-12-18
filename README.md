# Samuel Ferreira — Portfólio profissional

[Acesse o portfólio](https://samferreira97.github.io/portfolio/)

Site estático em português que apresenta a trajetória profissional e acadêmica de Samuel Ferreira, seus projetos de tecnologia, competências em análise de dados, formação e produção científica, além de serviços e catálogos comerciais. A identidade visual utiliza temas claro e escuro, destaques em violeta e fontes Bricolage Grotesque e IBM Plex Sans.

## Projetos

- **COPOM MULHER:** fichas, atendimentos e encaminhamentos ao PROVID. Código privado; capturas reais de execução local com banco vazio.
- **Monitoramento de Ocorrências:** importação de planilhas, intervenções e fechamento de relatórios com verificação de pendências. Prévia conceitual identificada na página.
- **Kaká Lacerda — Flores e Cestas:** catálogo de presentes com atendimento contextual pelo WhatsApp.
- **Distribuidora Primo Bode:** catálogo de bebidas com busca, categorias e consulta pelo WhatsApp.

O portfólio não contém o código privado dos sistemas nem bases de dados de atendimentos.

## Produção científica

- Coautoria: **Violência Doméstica e Jogos de Futebol no Distrito Federal: Evidências Empíricas da Libertadores 2025**, Revista Ciência & Polícia, v. 12, n. 2, e26002, 2026. [DOI](https://doi.org/10.59633/2316-8765.2026.454).

## Estrutura

- `index.html`: conteúdo, metadados de compartilhamento e estilos responsivos.
- `portfolio.js`: filtros, detalhes de projetos e galeria ampliável por projeto.
- `*.webp`: 14 capturas reais. A página destaca nove, e a galeria permite explorar todas.
- `curriculo-samuel-ferreira.pdf`: resumo profissional com os contatos publicados no portfólio.
- `favicon.svg` e `social-preview.jpg`: identidade e prévia de compartilhamento.
- `*.woff2`: fontes locais. Licenças nos arquivos `LICENSE-font-*.txt`.
- `.nojekyll`: publicação estática no GitHub Pages.

## Visualizar e atualizar

Não há etapa de build nem instalação de dependências. Sirva a pasta com qualquer servidor HTTP estático ou abra `index.html` no navegador. Mantenha os arquivos de imagens, fontes e JavaScript ao lado do HTML.

Edite os textos no HTML e os dados dos modais em `portfolio.js`. Os botões de contato usam links diretos; não há formulário, rastreadores ou banco de dados neste portfólio.

O GitHub Pages está configurado para publicar a branch `main`, pasta `/ (root)`. Commits nessa branch atualizam o site após a conclusão do workflow de publicação.

## Verificações do redesign

Filtros de projetos, detalhes de COPOM MULHER e galeria com navegação foram exercitados no navegador. O layout foi inspecionado em desktop e em quadros com larguras de 320, 390 e 768 pixels. Foram conferidos os arquivos locais, âncoras, textos alternativos, sintaxe JavaScript e conteúdo do currículo em PDF.

## Contato

- [WhatsApp](https://wa.me/5561993071004)
- [Instagram](https://www.instagram.com/samferreiras2/)
- [LinkedIn](https://www.linkedin.com/in/samuel-silas-dos-santos-ferreira-928618174/)
- [GitHub](https://github.com/SamFerreira97)


## Implantação no Cloudflare Workers

O Worker `samuel-ferreira-portfolio` serve os arquivos estáticos do portfólio. A configuração `wrangler.jsonc` mantém o nome do Worker e o endereço público existentes. A preparação dos arquivos não altera o código HTML, CSS ou JavaScript nem inclui o subdiretório de outro site.

- Comando de build: `node scripts/build-cloudflare.mjs`
- Comando de deploy: `npx wrangler deploy`
- Branch de produção: `main`

O script copia apenas os arquivos públicos do portfólio e, se existirem, as pastas de recursos `assets`, `images` e `fonts`. O diretório `dist-cloudflare` é gerado durante o build e não deve ser versionado. A publicação automática requer a conexão do repositório nos Builds do Worker no Cloudflare; o GitHub Pages permanece independente.
