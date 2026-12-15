---
title: Automação do monitoramento de acesso remoto (VPN)
summary: Projeto aplicado da pós em Engenharia e Arquitetura de Dados (XP Educação, conceito A). Automatiza a coleta, o tratamento e a visualização dos acessos VPN cruzados com o Active Directory, com Power Automate, SharePoint e Power BI.
problem: Consolidação manual de relatórios de VPN e AD em planilhas, lenta, sujeita a erros e fora do prazo do RH.
category: Power BI e Fabric
tech: [Power BI, Power Query (M), Power Automate, SharePoint, Active Directory, Gateway on-premises]
status: laboratorio
featured: false
order: 4
---

> Projeto acadêmico em ambiente simulado. A empresa, os usuários e os dados mostrados são fictícios, como definido no próprio projeto.

## Contexto

No cenário estudado, a equipe de TI extraía manualmente o relatório de acessos VPN do firewall e os dados de usuários do Active Directory, consolidava tudo em planilhas e enviava ao RH. O processo tomava tempo, gerava erros e não atendia o RH no prazo.

Três perfis guiaram a solução: o RH, que precisa de dados confiáveis e atualizados; o gestor de TI, que quer tirar a equipe do trabalho repetitivo; e o colaborador, que quer transparência sobre como seu trabalho remoto é registrado.

## Objetivo

Eliminar o trabalho manual da TI na consolidação dos dados e entregar ao RH um painel atualizado todos os dias, em até 8 semanas, usando ferramentas Microsoft já disponíveis.

## Arquitetura

![Fluxo automatizado: o firewall envia o relatório .csv por e-mail, o Power Automate salva o anexo no SharePoint, e o Power BI cruza esse arquivo com o Active Directory](./vpn/novo-cenario.png)

1. O firewall envia o relatório de acessos VPN em `.csv` por e-mail, em horário agendado.
2. Uma regra no Outlook move o e-mail para uma pasta dedicada.
3. Um fluxo no Power Automate extrai o anexo e o salva numa pasta do SharePoint.
4. O Power BI lê a pasta e o Active Directory pelo gateway on-premises, faz o ETL no Power Query e atualiza o painel todo dia às 6h.

## Implementação

O trabalho foi dividido em três sprints, com backlog acompanhado num quadro Kanban:

- **Sprint 1:** envio automático do relatório da VPN por e-mail e regra de armazenamento no Outlook.
- **Sprint 2:** fluxo no Power Automate, conexão do Power BI ao AD e à pasta, e ETL completo em linguagem M (tipos, duração das sessões, semana e mês, junção com dados do usuário e do gestor).
- **Sprint 3:** dashboard com filtros por gestor, usuário e data, e atualização agendada no Power BI Service.

![Modelo de dados: tabela de usuários do AD relacionada um-para-muitos com a tabela de sessões VPN, mais tabelas de medidas e de data de atualização](./vpn/modelo.png)

![Dashboard no Power BI com horas e dias de conexão por usuário ao longo dos meses](./vpn/dashboard.png)

Na simulação, o firewall foi substituído por um `.csv` com os mesmos campos, o SharePoint pelo OneDrive e o AD real pelo domínio de uma empresa fictícia.

## Resultados no ambiente simulado

- Fluxo ponta a ponta funcionando sem intervenção manual, do e-mail ao painel.
- Atualização diária automática do dashboard às 6h.
- Painel interativo de conexões por usuário, gestor e período.

## Aprendizados

- Regras de e-mail são o ponto frágil: precisam de validação contínua, porque mudanças no fluxo de mensagens quebram a automação.
- Ciclos curtos e contato próximo com os usuários finais (RH e TI) ajudaram a ajustar a solução ao problema real.

## Próximos passos

- Integrar com o portal do RH para comparar os acessos com os dias de home office escolhidos por cada colaborador.
- Alertas automáticos por e-mail quando o acesso divergir do planejado.
- Painel gerencial com taxa de adesão ao home office, tempo médio conectado e comparação entre áreas.
