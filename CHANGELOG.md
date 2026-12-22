# Changelog

Todas as mudanças relevantes deste projeto são documentadas aqui.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o
esquema de versionamento descrito em
[`docs/adrs/0005-esquema-de-versionamento.md`](./docs/adrs/0005-esquema-de-versionamento.md):
`vMAJOR.MINOR.PATCH-HHHHHHH-stage`.

## [Unreleased]

### Changed

- Build passa a ser export estático (`output: "export"`, imagens sem otimização
  sob demanda) para hospedagem num Worker de assets estáticos da Cloudflare, com
  `wrangler.jsonc`
  ([ADR-0010](./docs/adrs/0010-hospedagem-estatica-na-cloudflare-pages.md)).

### Removed

- Formação acadêmica da seção Sobre e do currículo em PDF.

### Added

- Linha na seção Sobre sobre o estudo atual de desenvolvimento com IA.
- Estrutura inicial de Architecture Decision Records (`docs/adrs/`), ADRs 0000–0009.
- Design system do projeto (`docs/design-system.md`): tokens, escala tipográfica,
  paleta dark/light, componentes de UI, padrões de movimento, chrome global
  (navbar responsiva, barra de progresso de rota, botão voltar-ao-topo, rodapé
  com ano automático), faixa de contadores e área de foto de perfil.
- Arquivos de base do repositório: `README.md`, `LICENSE` (MIT), `NOTICE.md`
  (licenciamento dual e aviso de originalidade), `.gitignore`, `.editorconfig`,
  `.nvmrc`, `VERSION`, `.release-stage`.
