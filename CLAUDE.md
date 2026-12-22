# Modelos de sites para negócios locais

Modelos de sites (lanchonete, barbearia, escritório etc.) para vender a pequenos negócios no Brasil. Textos em pt-BR.

- Antes de qualquer tela, leia e siga `docs/guia-design.md`: processo, regras anti "cara de IA", textos, regras legais por nicho e checklist.
- A skill principal de design é `taste-skill`. Para revisar um modelo existente, use `redesign-skill`.
- Proposta (4–6 variantes + prints) antes de código; o dono escolhe pela AskUserQuestion.
- Telefones de exemplo sempre com DDD 00. Nunca inventar avaliações, clientes ou números.
- No PC fica só regra, contexto e código. Arquivos brutos vão para o GitHub e saem do disco.
- Todo modelo v0.2+ é modificável por bloco de configuração (`window.SITE` + `previas/v0.2/motor.js`): siga `docs/config-modelos.md`. Grupos: lanchonete, barbearia, escritório, pet shop, clínica, salão, academia, oficina, imobiliária (um modelo serve para todo o grupo).
