# Changelog

Todas as alterações relevantes deste projeto serão documentadas neste arquivo.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o projeto usa versionamento semântico a partir da estabilização da primeira versão publicável.

## [Unreleased]

### Added

- Cupons Ápice e Lescent (EMCASA, 15% OFF), com os links do site principal sem alteração.
- Percentuais conferidos no checkout em 30/12: Gocase cai para 10% (sem mínimo), BioBio passa a "até 24%" (só em compra maior), BOLD, Pink Cheeks e Rituária sobem para 15%, e o aumento temporário da Simple Organic vai de 10% para 15%.
- Cupons GearUP (SONAR10, 10%), Principessa (CECIPSSA, 10%), WebContinental (EMCASA, R$ 30 em eletros Gallant) e Kokeshi (CECILIAM, 10%), e o código de recompensa da JOLSE (CECILIA, 5%), com os links do site principal sem alteração.
- Cupom Gummy (GUMMYEMCASACOMCECILIA, 10% OFF), com o link do site principal sem alteração.
- Cupom Blumi (MAUAD, 20% OFF), com o link do site principal sem alteração.
- Cupom Philips Walita (WLEMCASACOMCECILIA, 12% OFF), com o link do site principal sem alteração.
- Gocase com aumento para 15% OFF (CECILIAA) até 10/12, voltando sozinho para 12% depois.
- Cupons ZZ Mall (ZZCUPOM43177, até 15%), Arm Fitness (EMCASARM, 5%) e Cicatribem (EMCASACOMCECILIA, 10%), com os links do site principal sem alteração.
- Cupons Pink Cheeks (PNK-EMCASACOMCECILIA, 10%), Gocase (CECILIAA, 5%), Cola e Decora (EMCASACOMCECILIA, 10%), Denavita (EMCASA, 10%), BioBio (EMCASABIOBIO, 10%) e Océane (EMCASA, 10%), com os links do site principal sem alteração.
- Starlink como ticket de indicação, com "R$ 200" em destaque para quem assina pela primeira vez, sem ser chamada de cupom.
- Cupons BAW Clothing (BAWEMCASACOMCECILIA, 10%), L'Amazonie (CECILIA, 5%), Rituária (EMCASA, 10%), Adaptogen (CECILIA, 10%), Barbour's Beauty (CECILIALINHARES, 10%) e BOLD Snacks (CECILIA15, 20%), com os links do site principal sem alteração.
- Proton com ticket "até 75% OFF" que abre um painel com um link por produto (VPN, Mail, Pass, Drive e Lumo), sem código e sem ser chamada de cupom, antes da Lejour.
- Cupons La Ganexa (CECILIA, 10% OFF) e Prohall (CECILIAMC, até 10% OFF) na seção de cupons.
- Cupom Petz (EMCASA, 10% OFF) na seção de cupons, com o link da loja da Cecília no Parceiro Petz.
- Cupom Hostinger (SONAR20, 20% OFF) na seção de cupons, com link de indicação que já leva o código.
- Cupom HolyFoods (EMCASA, 15% OFF) na seção de cupons.
- Cupom Simple Organic (S-EMCASACOMCECILIA, 5% OFF) na seção de cupons, com link que já aplica o código.
- Códigos com prazo: a I Wanna Sleep mostra CECIEMCASA15 (15% OFF) com o chip "Aumento até 08/11" de 04 a 08/11 e de novo em 26 e 27/11, e volta sozinha ao CECIEMCASA (10%) fora dessas datas.
- Cupom Toda Up (MAUAD, 10% OFF) na seção de cupons, com link que já aplica o código no carrinho.
- Cupom Bagaggio (CECILIA10, 10% OFF) na seção de cupons.
- Cupom Skelt (SKEMCASACOMCECILIA, 10% OFF) na seção de cupons.
- Cupom Belive (MAUAD, 10% OFF) na seção de cupons.
- Cupom Mais Mu (MMEMCASACOMCECILIA, 10% OFF) na seção de cupons.
- Cupons Cléa Store (CSEMCASACOMCECILIA, 10%), Probiótica (PRO10EMCASACOMCECILIA, até 10%), Max Titanium (MAX10EMCASACOMCECILIA, até 10%), Black Skull (CECILIA10, 10%) e Dr. Peanut (DREMCASACOMCECILIA, 10%), com os links do site principal sem alteração. Códigos longos quebram em duas linhas no canhoto.
- SHEIN com painel que explica o código de indicação 4CW5Y e as campanhas 37S3442 e G326U6B, todos pesquisados no aplicativo.
- Lejour como ticket de link (lista de casamento grátis), sem botão de copiar e sem ser chamada de cupom.
- Cupom Insider (EMCASACOMCECILIA, 15% OFF) na seção de cupons, com link que já aplica o código no carrinho.
- Cupom Let's Eat It (MAUAD, 5% OFF) na seção de cupons.
- Passo no workflow do YouTube que impede a desativação do agendamento por inatividade.
- Card de Cupons Magalu nos links principais, com painel de cópia para dez códigos, regras de uso e acesso direto à loja Magazine Você da Cecília.
- Guia de contribuição em `AGENTS.md`.
- Protótipo alternativo preservado em `backup_alternativo_codex/`.
- Documentação específica do projeto em `README.md`.
- Camada centralizada para links e tipos compartilhados.
- Consumo em tempo real do feed `ultimos-posts-dicas.json`.
- Sincronização do YouTube durante desenvolvimento e build, sem expor tokens no bundle.

### Changed

- Deploy aponta para o IP fixo da hospedagem nova (186.244.156.55); o anterior recusa o login desde a troca de 18/12.
- Toda Up mostra 15% OFF com o chip "Tempo limitado"; Barbour's Beauty, Denavita e Skelt voltam a 10%.
- Hostinger vira link de indicação, sem código: a loja retirou o SONAR20 do carrinho e o link aplica os 20%.
- Skelt sobe de 10% para 20% OFF (SKEMCASACOMCECILIA).
- Barbour's Beauty sobe para 15% OFF (compras a partir de R$ 59,90) e Denavita para 12% OFF.
- Starlink: o bônus de indicação para quem assina pela primeira vez cai de R$ 200 para R$ 100.
- Gocase sobe para 20% OFF (CECILIAA, compras a partir de R$ 99,90), igual ao site principal; o aumento temporário de 15% até 10/12 sai do código.
- Simple Organic sobe temporariamente para 10% OFF, com o chip "Tempo limitado" até a loja encerrar o aumento.
- Arm Fitness passa a abrir pelo link de afiliado da Peach, igual ao site principal.
- Toda Up mostra MAUAD com até 32% OFF e o chip "Aumento até 14/12" no Flash 12.12 (08 a 14/12), e volta sozinha aos 10% depois.
- Revisão dos percentuais pelo site principal: L'Amazonie e Gocase sobem para 12%, BOLD Snacks fica em 10%, os aumentos de Black Friday (Rituária, Barbour's Beauty, Denavita, BOLD e I Wanna Sleep) saem, e a Proton passa a até 80% OFF (VPN até 70%, Mail, Pass e Drive até 80%, Lumo até 23%).
- Aumentos de Black Friday desde 27/11, sem data de fim e com o chip "Tempo limitado": Rituária e Denavita (EMCASA) e Barbour's Beauty (CECILIALINHARES) com 15% OFF, BOLD Snacks (CECILIA15) com 25% OFF.
- Toda Up volta a mostrar MAUAD com 10% OFF, sem o chip "Tempo limitado".
- Toda Up mostra MAUAD com 15% OFF e o chip "Tempo limitado" a partir de 11/11, sem data de fim; códigos com prazo aceitam ficar sem data de fim.
- I Wanna Sleep mostra CECIEMCASA11 (11% OFF) com o chip "Aumento até 11/11" só em 11/11, até 23h59.
- Ordem dos cupons: Damie e Insider no topo, os demais em ordem alfabética, Lejour e Magalu por último.
- Ticket da SHEIN passa a mostrar "Promo exclusiva" no lugar de "Indicação".
- Cupom Dolce Gusto (CECI) atualizado de 5% para 10% OFF.
- Workflow de deploy fixado em `ubuntu-24.04`, para a migração do `ubuntu-latest` para o Ubuntu 26 não mudar o ambiente sem aviso.
- Cupom Nestlé Nutre (CECI) atualizado de 5% para 10% OFF.
- Redes sociais, mídia kit e rodapé redesenhados; números do mídia kit contam até o valor ao aparecer na tela.
- Barra do navegador em laranja e descrições de compartilhamento com cupons em primeiro lugar.
- Tickets compactos em uma linha, com canhoto marinho; cupons, WhatsApp e links cabem na primeira tela de um celular de 375×812.
- Ordem da página: cupons, WhatsApp e links, ofertas do dia e vídeos.
- WhatsApp e links viram linhas compactas; fundo da página passa a ser branco com tinta marinho.
- Card de oferta mostra só imagem e preços; título fica no nome acessível do link.
- YesStyle abre um painel explicando o Reward Code CECILIA010 antes de seguir para a loja; Magalu passa a se chamar "MAGALU".
- Carrosséis de ofertas e vídeos compartilham `useCarousel` e `CarouselArrows`; painéis de cupom compartilham `CouponSheet`.
- Topo redesenhado em faixa laranja com Bricolage Grotesque: perfil, título "Meus cupons" e nota manuscrita em Caveat.
- Cupons viram tickets com picote, código em destaque como botão de copiar, adesivo de desconto e carimbo "Copiado".
- Cupons Magalu saem dos links e entram na zona de cupons; o painel usa `<dialog>` nativo com foco preso e fechamento por Esc.
- Animação de entrada dos tickets "saindo da impressora", mantendo a respiração periódica; tudo desligado com movimento reduzido.
- Cliques na loja e cópias de cupom dos parceiros passam a ser registrados no Analytics.
- Avatar do cabeçalho e favicon reduzidos de 525 KB para 10 KB; imagem de compartilhamento com 1200 px e 166 KB.
- Mini mídia kit atualizado com os dados de agosto de 2026.
- Card de receitas aponta direto para `emcasacomcecilia.com/receitas`, com ícone de talheres.
- Card da Damie nos links leva ao hub de reviews e guias `damie.emcasacomcecilia.com`.
- Card Magalu renomeado para "Meus Cupons EXCLUSIVOS na MAGALU", com o logo da Magalu.
- Link da YesStyle atualizado para a URL afiliada de maior comissão.
- Projeto original do Kimi movido do subdiretório para a raiz.
- Pacote renomeado para `em-casa-com-cecilia-linkhub`.
- Dependências vulneráveis atualizadas com `npm audit fix`.
- Tipagem da resposta da API do YouTube corrigida.
- Ciclo de limpeza do fundo WebGL corrigido.
- Configuração do Vite simplificada e plugin de inspeção do Kimi removido.
- Ofertas demonstrativas substituídas pelo feed público real do Dicas.
- Vídeos fictícios substituídos pelos seis uploads mais recentes do canal configurado.
- Links oficiais centralizados a partir do site principal.
- Foto oficial da Cecília aplicada ao perfil.
- Métricas do mídia kit atualizadas para alcance e engajamento informados.
- Título, idioma e metadados básicos da página atualizados.
- Dicas & Promoções movido dos links principais para um card fixo no carrossel.
- E-book Air Fryer mantido como configuração desativada.
- Domínio canônico definido como `link.emcasacomcecilia.com`.
- Suporte a Google Analytics 4 e eventos de clique preparado via ambiente.
- Fundo WebGL atual preservado em backup antes dos estudos visuais.
- Fundo WebGL substituído pelo tema estático de papel premium claro.
- Cabeçalho reorganizado horizontalmente para exibir mais conteúdo antes da rolagem.
- Animações de entrada simplificadas para não ocultar conteúdo nem manter cartões flutuando.
- Cores de cartões, controles e textos ajustadas para contraste no tema claro.
- Links das redes sociais movidos do rodapé para o cabeçalho.
- E-mail de contato comercial adicionado abaixo do mídia kit.
- Redes sociais reposicionadas antes da área “Marcas”.
- Ícones genéricos substituídos por logotipos de redes sociais sem círculos.
- Cabeçalho atualizado com slogan oficial e link do perfil para o Instagram.
- Nome “Cecília Mauad” recebeu destaque editorial no cabeçalho.
- Textos dos links principais e descrição da DAMIE revisados.
- Logotipos oficiais de DAMIE, Dolce Gusto e YesStyle aplicados aos cupons.
- Interação de troca de texto restaurada nos links e estendida aos cupons.
- Favicon configurado com a foto oficial da Cecília.
- Checklist de publicação revisado para o estado atual do projeto.
- URLs rastreáveis de DAMIE e YesStyle aplicadas aos cupons.
- WhatsApp removido das redes sociais e substituído por X/Twitter.
- Campo fictício de WhatsApp direto removido da configuração.
- Primeira publicação definida sem GA4 até a implementação do consentimento.
- URL oficial da Dolce Gusto corrigida.
- YesStyle identificada como código de recompensa cumulativo, não cupom.
- Títulos dos links receberam transição de texto e movimento sutil dos ícones.
- Chips dos benefícios dos cupons receberam contraste reforçado.
- Propriedade GA4 `emcasacomcecilia` escolhida para preservar a jornada da marca.
- Measurement ID do GA4 configurado com coleta desativada até consentimento.
- Chip de recompensa removido da YesStyle e descrição cumulativa simplificada.
- Cards de cupons redesenhados como tickets compactos com aba destacável para copiar o código.
- Layout responsivo validado no modo mobile do navegador para a primeira publicação.
- Primeira versão aprovada publicada no repositório GitHub `brunollds/linktree`.
- Primeira versão publicada em `https://link.emcasacomcecilia.com`.
- HTTPS, imagens, ofertas, cupons e vídeos validados em produção.
- Seções “Links” e “Cupons” trocaram de posição na página.
- Workflow agendado criado para sincronizar YouTube e publicar na Hostinger às terças, quintas e sábados.
- Workflow atualizado para Node 24 e configuração SSH resiliente sem dependência de `ssh-keyscan`.
- Chave SSH do workflow alterada para Base64 para preservar sua formatação no GitHub Secrets.
- Arquivos `sitemap.xml`, `robots.txt` e `llms.txt` adicionados para mecanismos de busca e agentes de IA.
- Meta tag de verificação do Bing Webmaster Tools adicionada.
- Cupons Nestlé Nutre e I Wanna Sleep adicionados com logotipos oficiais.
- Chip `5% OFF` restaurado no card da YesStyle.
- Badge percentual das ofertas movido para o topo da imagem para compactar os cards.
- Encaixe dos logotipos dos cupons ajustado para preservar proporções das marcas.
- Ícone e badge de acesso do Mídia Kit ajustados para verde mais legível.
- Microanimação de respiração adicionada em sequência para cupons, WhatsApp e site principal.
- SEO técnico revisado com Twitter Card, JSON-LD, headings semânticos, `alt` descritivo e labels acessíveis.
- Roadmap do projeto criado em `ROADMAP.md`.
- Respiração dos cards ajustada para 3 ciclos gerais com 10 segundos entre eles.
- GA4 ativado no ambiente local e no workflow agendado de deploy.
- Roadmap ampliado com imagem social dedicada e plano de fallback para ofertas.
- Fallback HTML sem JavaScript adicionado com `h1` real para crawlers que não renderizam React.

### Design Studies

- Galeria independente criada com seis alternativas de fundo para comparação.

### Removed

- Overrides `!important` do tema escuro antigo, fontes Inter e Space Grotesk e campos sem uso do tipo `Offer`.
- Fundo WebGL `src/components/fluid/`, sem uso desde o tema estático.
- Tokens de cor e animação do Tailwind sem uso, plugin `tailwindcss-animate` e classes CSS mortas.
- Catálogo shadcn com aproximadamente 50 componentes não utilizados.
- Arquivos residuais do template Vite: `Home.tsx`, `LinkCard.tsx` e `App.css`.
- Hooks, utilitários e configuração shadcn sem referências.
- 251 pacotes transitivos associados ao código removido.

### Security

- Auditoria npm reduzida de 9 vulnerabilidades para 0.

### Validation

- `npm run lint` executa sem erros.
- `npm run build` gera o bundle de produção com sucesso.
