# Pindorama — Povos Originários do Brasil

Enciclopédia cultural digital dedicada à valorização, memória, línguas e territórios dos povos indígenas do Brasil.

## Proposta e Impacto Social

* **Problema:** combater a desinformação e a invisibilidade histórica sobre a diversidade dos povos originários brasileiros.
* **Público-alvo:** estudantes, pesquisadores, educadores e público adulto interessado em cultura, história e territórios indígenas.
* **Objetivos de Desenvolvimento Sustentável (ODS):**
  * **ODS 4 — Educação de Qualidade:** acesso estruturado a informações sobre etnias, línguas, glossário e dossiês culturais.
  * **ODS 10 — Redução das Desigualdades:** reconhecimento da pluralidade cultural e dos territórios originários.
* **Impacto esperado:** ampliar o acesso a conteúdos organizados e confiáveis sobre a sociodiversidade indígena, incentivando pesquisa, respeito e participação colaborativa com curadoria.

## Fluxo de Contribuição e Curadoria

* Novos cadastros de povos/etnias e sugestões/atualizações (tanto na aba `Sugestão` quanto dentro do dossiê de cada povo) não entram automaticamente na base pública: vão para análise da equipe.
* A curadoria dos itens pendentes fica restrita ao acesso da equipe, permitindo aprovar (incorporando ao acervo, terras indígenas e mural de contribuintes) ou rejeitar envios.

## Arquitetura do Projeto

* **`src/` e `public/` (Frontend em React + Vite):** interface componentizada com navegação por abas (`Povos & Etnias`, `Terras Indígenas`, `Glossário`, `Sugestão`, `Contribuintes` e `Sobre & ODS`), busca, filtro por região, dossiês completos e persistência local (`localStorage`) com suporte a integração com API via `VITE_API_URL`.
* **Backend & Banco de Dados (Java + MySQL):** modelagem relacional e estrutura de endpoints REST para etnias, terras indígenas e glossário.

* * **Site publicado:** https://pindorama-six.vercel.app
