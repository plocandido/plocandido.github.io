# Portfólio — Pedro

Site estático em [Astro](https://astro.build) + TypeScript + Tailwind CSS, publicado no GitHub Pages a cada commit na `main`. Sem servidor, sem banco, custo zero (só o domínio, quando houver).

## Como editar

Dá para editar tudo pelo próprio site do GitHub (abra o arquivo, clique no lápis, salve). Em cerca de um minuto o site atualiza.

| Quero mudar | Arquivo |
| --- | --- |
| Nome, título, frase do topo, links, chave do formulário | `src/data/site.ts` |
| Tecnologias e nível de cada uma | `src/data/skills.ts` |
| Projetos (um arquivo por projeto) | `src/content/projetos/*.md` |
| Currículo | coloque `public/curriculo.pdf` e mude `hasResume` para `true` em `site.ts` |

### Novo projeto

Copie um arquivo de `src/content/projetos/`, troque o nome do arquivo (vira o endereço) e preencha o cabeçalho:

```yaml
title: Nome do projeto
summary: Uma ou duas frases.
category: Automação   # Infraestrutura | Data & Analytics | Engenharia de Dados | Automação | Observabilidade | Power BI e Fabric
tech: [Python, REST API]
status: implementado  # implementado | laboratorio | estudo | rascunho
featured: true        # aparece na página inicial (até 3)
order: 1
github: https://github.com/...   # opcional
```

Regra do site: nada de empresas, datas, resultados ou certificações que não sejam reais e confirmados.

## Rodar no computador (opcional)

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera a pasta dist/
```

## Domínio próprio

Quando o domínio for comprado: crie `public/CNAME` com o domínio, troque `site` em `astro.config.mjs` e o endereço do sitemap em `public/robots.txt`, e configure o DNS no registrador conforme a [documentação do GitHub Pages](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).
