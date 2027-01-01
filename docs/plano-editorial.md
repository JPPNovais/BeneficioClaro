# Plano editorial — Benefício Claro

Backlog priorizado de artigos. A rotina diária (agendamento) escolhe **o próximo
artigo a escrever** seguindo o [CONTENT_GUIDE.md](../CONTENT_GUIDE.md) e o
[CLAUDE.md](../CLAUDE.md), publica e marca o item como concluído (`- [x]`).

**Ordem de escolha do tema (importante):**
1. **Notícia primeiro.** Faça uma busca rápida por novidades importantes e datadas do
   escopo (nova tabela de INSS/IRRF, salário mínimo, mudança de regra trabalhista,
   prazos do IR, Selic, calendário do mês, portaria). Se houver algo **relevante,
   atual e verificável em fonte oficial que ainda não está no site**, escreva essa
   NOTÍCIA (categoria `noticias`, ou a categoria do tema quando for específico).
2. **Senão, evergreen — na ordem dos silos.** Pegue o primeiro item `- [ ]` cujo
   arquivo ainda **não existe**, respeitando esta prioridade de seção:
   `trabalho` → `fgts` → `inss` → `financas` → `renda-extra` → benefícios sociais.
   O silo `trabalho` é o foco do site; os benefícios estão em **manutenção**.

**Nunca repita.** Antes de escrever, confira os artigos existentes. Se o tema já foi
publicado, **atualize o artigo antigo** (e a `dataAtualizacao`) em vez de criar um
quase igual — conteúdo duplicado prejudica SEO e AdSense.

Regras ao publicar:
- Datas do frontmatter = data da execução (`dataPublicacao` e `dataAtualizacao`).
- Gerar a **capa** (`node scripts/gen-covers.mjs <slug> "<título>" <icon> "<EYEBROW>"`)
  e referenciar em `capa`/`capaAlt` no frontmatter.
- **Amarrar à ferramenta.** Todo artigo de `trabalho`/`fgts` linka a calculadora do
  tema no corpo (e `/metodologia` quando cita alíquota). Artigo órfão não entra.
- **Números vêm de `src/data/`.** Se o artigo cita alíquota, faixa ou teto, use os
  mesmos valores das tabelas — e, se a norma mudou, atualize a tabela e o
  `atualizadoEm` no mesmo commit.
- Nunca inventar autor nem credencial (ver `src/config/autores.ts`).
- Um artigo por execução. `npm run build` tem que passar.

**Escopo do site:** **o dinheiro de quem trabalha** — salário e descontos, rescisão,
férias e 13º, FGTS, INSS/aposentadoria, MEI/renda extra e finanças do dia a dia.
Benefícios sociais seguem como silo secundário (`/beneficios`), em manutenção: podem
render notícia e atualização, mas não são a prioridade de novos artigos.

## Notícias (atualidades)

Não é um backlog fixo — vem dos acontecimentos. A cada execução, priorize se houver
novidade importante e verificável. Exemplos de boa notícia datada: nova tabela do IRRF
ou do INSS, salário mínimo do ano, Imposto de Renda (prazos, restituição), Selic/juros,
reajustes e portarias trabalhistas, rendimento anual do FGTS, calendário e valores do
mês (FGTS, INSS, Bolsa Família), mudanças no CadÚnico/biometria.

## Salário, rescisão e direitos (categoria: trabalho) — PRIORIDADE

Silo principal. Cada item abaixo é o par de uma calculadora (existente ou no roadmap
de `src/config/ferramentas.ts`); siga a "Estrutura do artigo de cálculo" do
[CONTENT_GUIDE.md](../CONTENT_GUIDE.md).

- [x] como-calcular-salario-liquido — a conta completa, INSS + IRRF, com exemplo (linke /ferramentas/calculadora-salario-liquido) `[salario]`
- [x] tabela-inss-2026 — faixas, teto e desconto máximo, com a conta da parcela a deduzir `[salario]`
- [x] tabela-imposto-de-renda-2026 — faixas, isenção, redutor e dedução por dependente `[salario]`
- [x] como-calcular-rescisao — todas as verbas da demissão sem justa causa, com exemplo fechado `[rescisao]`
- [x] aviso-previo-como-funciona — trabalhado x indenizado, os 3 dias por ano, quem paga o quê `[rescisao]`
- [x] pedido-de-demissao-o-que-recebo — o que se perde ao pedir as contas `[rescisao]`
- [x] acordo-mutuo-demissao — demissão por acordo: 20% de multa, 80% do saque, sem seguro `[rescisao]`
- [x] seguro-desemprego-quem-tem-direito — requisitos, número de parcelas e valor `[rescisao]`
- [x] como-calcular-ferias — férias + 1/3, proporcionais e os descontos `[ferias-decimo]`
- [x] vender-ferias-vale-a-pena — abono pecuniário: quanto rende vender 10 dias `[ferias-decimo]`
- [x] como-calcular-decimo-terceiro — as duas parcelas e por que a 2ª vem menor `[ferias-decimo]`
- [x] como-calcular-hora-extra — 50% e 100%, reflexo no DSR, com exemplo `[outros-direitos]`
- [x] adicional-noturno-como-calcular — 20%, hora reduzida de 52min30s `[outros-direitos]`
- [x] justa-causa-o-que-recebo — o que sobra e quais faltas configuram `[rescisao]`
- [x] vale-transporte-quem-tem-direito — quem tem direito, o desconto de 6%, home office e híbrido `[outros-direitos]`
- [x] o-que-e-dsr-descanso-semanal-remunerado — o que é o DSR, como funciona para horista/comissionista e quando se perde por falta `[outros-direitos]`
- [x] banco-de-horas-como-funciona — regras do banco de horas, prazos de compensação e quando vira hora extra `[outros-direitos]`
- [x] ferias-coletivas-como-funcionam — o que são férias coletivas, aviso prévio de 15 dias e o que muda para o trabalhador `[ferias-decimo]`
- [x] adicional-insalubridade-periculosidade — graus (10/20/40% do mínimo) e periculosidade (30% do salário-base), por que não acumulam, laudo técnico `[outros-direitos]`
- [x] jornada-12x36-como-funciona — regras da escala 12x36, DSR embutido e adicional noturno na escala `[outros-direitos]`
- [x] equiparacao-salarial-quando-tenho-direito — regra do art. 461 da CLT, mesma função e mesmo salário, quadro de carreira `[outros-direitos]`
- [x] contrato-de-experiencia-rescisao-antecipada — arts. 479/480/481 da CLT, indenização de metade dos dias restantes e multa de 40% do FGTS na rescisão antecipada `[rescisao]`
- [x] estabilidade-da-gestante — art. 10 do ADCT, Súmula 244 do TST, estabilidade mesmo em contrato por tempo determinado e o que fazer se demitida `[rescisao]`
- [x] estabilidade-acidente-trabalho — garantia de emprego de 12 meses após o fim do auxílio-doença acidentário (Lei 8.213/91, art. 118) `[outros-direitos]`
- [x] rescisao-indireta-o-que-e-quando-pedir — "justa causa do empregador" (art. 483 da CLT), hipóteses, Tema 70 do TST sobre FGTS, e as verbas devidas `[rescisao]`
- [x] ferias-vencidas-pagamento-em-dobro — período concessivo (art. 134/137 da CLT), quando a dobra se aplica, fim da Súmula 450 do TST pela ADPF 501 do STF, e exemplo numérico `[ferias-decimo]`
- [x] participacao-nos-lucros-plr-como-funciona — Lei 10.101/2000, tributação exclusiva na fonte e como declarar no IR `[outros-direitos]`
- [x] decimo-terceiro-adiantado-na-ferias — como pedir a 1ª parcela do 13º junto com as férias e o que isso muda no fluxo de caixa `[ferias-decimo]`
- [x] adicional-de-transferencia-como-funciona — os 25% do art. 469 da CLT quando a transferência é provisória, cargo de confiança/cláusula contratual não excluem o direito (OJ 113 da SBDI-1), e quem paga a mudança (art. 470) `[outros-direitos]`
- [x] direitos-empregado-domestico — LC 150/2015: jornada de 44h, FGTS de 8%+3,2%, 13º, férias, vale-transporte, aviso prévio e seguro-desemprego de quem trabalha com carteira assinada em casa `[outros-direitos]`
- [x] trabalho-intermitente-como-funciona — art. 452-A da CLT: convocação com 3 dias, resposta em 1 dia útil, multa de 50%, pagamento imediato de férias/13º/DSR proporcionais, FGTS e INSS `[outros-direitos]`
- [x] atraso-pagamento-rescisao-multa-artigo-477 — prazo de 10 dias do art. 477 da CLT, multa de 1 salário por atraso (§8º), diferença da multa de 40% do FGTS e da multa administrativa, e o que fazer `[rescisao]`
- [x] salario-atrasado-o-que-fazer — prazo do art. 459 da CLT (5º dia útil do mês seguinte), correção monetária, a divergência sobre a multa do PN 72/TST e quando o atraso recorrente abre caminho para a rescisão indireta `[salario]`
- [x] teletrabalho-home-office-direitos — arts. 75-A a 75-F da CLT (Lei 14.442/2022): contrato escrito, quem paga internet/equipamentos, prazo de 15 dias para voltar ao presencial, hora extra e prioridade para PCD/pais de crianças pequenas `[outros-direitos]`
- [x] vale-alimentacao-vale-refeicao-desconto — é obrigatório, limite de desconto de até 20% e as regras da Lei do PAT (Lei 6.321/1976, Decreto 10.854/2021) sobre cartões de marca própria `[outros-direitos]`
- [x] contribuicao-sindical-desconto-obrigatorio — desde a reforma trabalhista (Lei 13.467/2017), o desconto da contribuição sindical só pode ocorrer com autorização prévia e expressa do empregado `[outros-direitos]`
- [x] imposto-de-renda-na-rescisao — o que é isento (aviso prévio indenizado, férias, FGTS e multa de 40%, Lei 7.713/1988 art. 6º, V) e o que é tributado (saldo de salário, 13º proporcional) na rescisão, com exemplo `[rescisao]`
- [x] desconto-de-pensao-alimenticia-no-salario — como é calculado o desconto de pensão alimentícia no holerite e na rescisão, limites e base de cálculo `[salario]`
- [x] abono-pecuniario-ferias-ir-inss — tributação do abono pecuniário (venda de 1/3 das férias): é isento ou tributado, diferença do terço constitucional normal `[ferias-decimo]`
- [x] intervalo-intrajornada-regras-e-pagamento — quanto tempo de intervalo por lei (15 min ou 1h-2h conforme a jornada), redução para 30 min por acordo coletivo (art. 611-A, Tema 1046 do STF) e o pagamento indenizatório pós-reforma (art. 71, §4º) x Súmula 437 do TST para contratos anteriores a 11/11/2017 `[outros-direitos]`
- [x] feriado-trabalhado-direitos — trabalhar em domingo ou feriado sem escala de revezamento: folga compensatória x pagamento em dobro (Súmula 146 do TST), diferença para quem já tem DSR aos domingos `[outros-direitos]`
- [x] registro-de-ponto-obrigatorio-regras — quem é obrigado a bater ponto (empresas com mais de 20 empregados, art. 74 da CLT), ponto eletrônico x manual x por exceção, e o que fazer se a empresa não registra ou registra errado `[outros-direitos]`
- [x] multa-do-artigo-467-clt-verbas-incontroversas — a multa de 50% sobre as verbas rescisórias não pagas/não contestadas na primeira audiência (art. 467 da CLT), diferença da multa do art. 477. Publicado em `trabalho` (subtópico `rescisao`), não em `fgts` — o item estava arquivado na seção errada do backlog: o tema não tem relação com FGTS `[rescisao]`
- [x] licenca-paternidade-quantos-dias — notícia: Lei nº 15.371/2026 (sancionada 31/03/2026) regulamenta a licença-paternidade e cria o salário-paternidade; hoje (2026) ainda vale 5 dias (ou 20 pela Empresa Cidadã), com aumento gradual para 10/15/20 dias a partir de 2027/2028/2029 `[outros-direitos]`
- [x] direitos-do-estagiario — Lei 11.788/2008: estágio obrigatório x não obrigatório, bolsa e vale-transporte, carga horária por nível de ensino, recesso de 30 dias (sem terço), por que não há FGTS/13º/INSS automático, e diferença para o Jovem Aprendiz `[outros-direitos]`
- [x] trabalho-temporario-lei-6019-como-funciona — Lei 6.019/1974 (alterada pela reforma trabalhista): diferença do CLT efetivo e do trabalho intermitente, prazo máximo, direitos garantidos (FGTS, 13º proporcional, férias proporcionais) e quando a empresa de trabalho temporário responde solidariamente `[outros-direitos]`
- [x] jornada-parcial-tempo-parcial-clt — art. 58-A da CLT: limites de 26h ou 30h semanais, salário/FGTS/13º proporcionais, e por que as férias NÃO seguem mais a extinta tabela do art. 130-A (revogada em 2017): hoje valem os mesmos 30 dias do art. 130 `[outros-direitos]`
- [x] direitos-do-comissionista — comissão integra o salário (art. 457, §1º da CLT), garantia do salário mínimo, comissão devida mesmo com inadimplência do cliente (Lei 3.207/1957), DSR (Súmula 27 do TST), hora extra do comissionista puro/misto (Súmula 340 e OJ 397 da SBDI-1) e a média de 12 meses em férias/13º/rescisão `[outros-direitos]`
- [x] ferias-fracionadas-ate-3-vezes — regras do fracionamento das férias em até 3 períodos após a reforma trabalhista (art. 134, §1º, da CLT): limites (um período de ao menos 14 dias, nenhum menor que 5), quem decide o fracionamento e o que não pode ser fracionado `[ferias-decimo]`
- [x] golpe-da-vaga-de-emprego-como-identificar — golpes de "taxa de inscrição", "material de trabalho" ou "curso obrigatório" em vagas falsas, base legal (art. 18 da Lei 6.019/74, art. 171 do CP), canais oficiais de denúncia (158, Delegacia Virtual, Disque 100) e o que fazer se já pagou

## FGTS (categoria: fgts)

- [x] consultar-saldo-fgts — como ver o saldo pelo app FGTS e pelo site da Caixa
- [x] saque-aniversario-fgts-como-funciona — como funciona e vale a pena? (linke a ferramenta /ferramentas/saque-aniversario-fgts)
- [x] fgts-demissao-sem-justa-causa — quanto recebo de FGTS + multa de 40%
- [x] saque-rescisao-x-saque-aniversario — diferença entre as duas modalidades
- [x] como-sacar-fgts — em quais situações dá para sacar o FGTS
- [x] fgts-rende-quanto — rendimento anual do FGTS
- [x] fgts-conta-inativa — como sacar FGTS de conta antiga/inativa
- [x] fgts-comprar-imovel — como usar o saldo do FGTS para comprar, construir ou abater a casa própria (Lei 8.036/1990, art. 20)
- [x] empresa-nao-depositou-fgts-o-que-fazer — prazo de recolhimento (dia 20, Lei 14.438/2022 + FGTS Digital), como provar pelo extrato, denúncia no 158/gov.br e prazo prescricional na Justiça do Trabalho
- [x] fgts-trabalhador-domestico — regras específicas do FGTS de quem trabalha em casa (LC 150/2015): alíquota de 8%+3,2%, movimentação e saque sem precisar de motivo
- [x] fgts-pode-usar-para-financiamento-estudantil — hipóteses de uso do saldo do FGTS fora da casa própria e da aposentadoria (quando a lei permite)
- [x] fgts-correcao-pela-inflacao-stf — decisão do STF (ADI 5090) que garante correção mínima do FGTS pela inflação (IPCA), desde 17/06/2024, sem retroatividade
- [x] fgts-aprendiz-como-funciona — alíquota reduzida de 2% (Lei 10.097/2000, art. 15 §7º da Lei 8.036/90) para o contrato de aprendizagem, exemplo de cálculo e quando dá para sacar
- [x] fgts-sobre-decimo-terceiro-e-ferias — a base de cálculo do FGTS inclui o 13º e o terço de férias; exemplo de depósito sobre essas verbas e prazo de recolhimento

## INSS e aposentadoria (categoria: inss)

- [x] como-consultar-o-inss — usar o Meu INSS pelo app e site
- [x] auxilio-doenca-quem-tem-direito — regras e como pedir
- [x] bpc-loas-quem-tem-direito — benefício de R$ 1 salário mínimo (idoso/deficiente)
- [x] aposentadoria-por-idade-regras — idade e tempo de contribuição em 2026
- [x] como-contar-tempo-de-contribuicao — CNIS, períodos que contam e como corrigir
- [x] quanto-vou-receber-de-aposentadoria — média dos salários e o cálculo do valor
- [x] salario-familia-quem-tem-direito — quem tem direito, valor da cota e limite de renda em 2026 (notícia: Portaria Interministerial MPS/MF nº 13/2026 reajustou a cota para R$ 67,54 e esclareceu o cálculo proporcional)
- [x] pensao-por-morte-quem-tem-direito — dependentes por classe, cota familiar, duração por idade do cônjuge e como pedir no Meu INSS
- [x] auxilio-reclusao-quem-tem-direito — benefício para dependentes de segurado de baixa renda preso, valor e como pedir
- [x] isencao-ir-aposentados-doenca-grave — quais doenças isentam o aposentado/pensionista do Imposto de Renda e como pedir
- [x] calendario-pagamento-inss — lógica do calendário por final do benefício (até/acima do mínimo), com as datas de outubro/novembro de 2026 (evergreen, atualizar mensalmente)
- [x] salario-maternidade-quem-tem-direito — quem tem direito (CLT, MEI, autônoma, doméstica, rural, desempregada), carência, 120 dias e valor por categoria
- [x] auxilio-acidente-quem-tem-direito — benefício indenizatório por sequela permanente após acidente, 50% do salário de benefício, sem carência, compatível com o trabalho `[inss]`
- [x] aposentadoria-por-incapacidade-permanente-regras — a antiga aposentadoria por invalidez: diferença do auxílio-doença e do auxílio-acidente, perícia, conversão automática e revisão `[inss]`
- [x] aposentadoria-especial-quem-tem-direito — exposição a agentes nocivos (15/20/25 anos), regra de pontos pós-EC 103/2019, PPP/LTCAT como prova e valor do benefício `[inss]`
- [x] prazo-revisao-beneficio-inss-decadencia — prazo de decadência de 10 anos para pedir revisão do cálculo do benefício já concedido (art. 103 da Lei 8.213/91), por que não vale para indeferimento/cessação (STF, ADI 6.096), a tese pendente do "10+10" no STJ (Tema 1.370) e como pedir pelo Meu INSS `[inss]`
- [x] pericia-medica-inss-como-funciona — como funciona a perícia médica do INSS (presencial e por análise documental), o que levar e o que fazer se for negada `[inss]`
- [x] quanto-tempo-demora-analise-beneficio-inss — prazo legal de 45 dias para análise do pedido (Lei 8.213/91, art. 41-A), o que fazer se atrasar e como acompanhar pelo Meu INSS `[inss]`
- [x] autonomo-como-contribuir-para-o-inss — contribuinte individual sem CNPJ: plano normal (20%) x simplificado (11%), valores de 2026, o que cada plano garante de aposentadoria e como complementar `[inss]`
- [x] aposentadoria-pessoa-com-deficiencia-regras — Lei Complementar 142/2013: tempo de contribuição por grau (leve/moderado/grave) e aposentadoria por idade aos 60/55 anos, sem alteração pela reforma de 2019 `[inss]`
- [x] aposentadoria-professor-regras-especificas — regras próprias da aposentadoria do professor da educação infantil/fundamental/médio (tempo reduzido e, nas transições, idade mínima menor), o que conta como efetivo exercício do magistério `[inss]`
- [x] aposentadoria-trabalhador-rural-regras — aposentadoria por idade rural (60 anos homem/55 mulher), sem exigência de carência contributiva formal, comprovação por autodeclaração + documentos e diferença para o segurado urbano `[inss]`
- [x] segurado-facultativo-baixa-renda-inss — dona de casa/estudante/desempregado de família de baixa renda no CadÚnico pode contribuir pagando só 5% do salário mínimo (Lei 12.470/2011, código 1929), requisitos cumulativos, o que garante (não conta para tempo de contribuição) e como complementar `[inss]`
- [x] decimo-quarto-salario-inss — notícia: PL 5.592/2026 (dep. André Janones) propõe dobrar o abono anual do INSS; tramitação em estágio inicial e alerta sobre o golpe do falso 14º salário que circula por SMS/WhatsApp `[inss]`
- [x] bpc-loas-valor-2027 — notícia: Decreto nº 13.219/2026 fixa o salário mínimo de 2027 em R$ 1.743, o que eleva automaticamente o valor do BPC/LOAS e o limite de renda per capita (1/4 do mínimo) de R$ 405,25 para R$ 435,75; inclui o calendário de pagamento de janeiro/2027 divulgado pelo INSS em 8/12/2026 `[inss]`

## Finanças do dia a dia (categoria: financas)

- [x] pix-como-usar-com-seguranca — limites e como evitar golpes no Pix
- [x] como-limpar-o-nome — Serasa Limpa Nome e Desenrola Brasil
- [x] abono-salarial-pis-pasep-2026 — quem tem direito, valor e calendário do abono salarial
- [x] custo-de-parcelar-no-cartao — quanto custa o rotativo e o parcelado, com exemplo
- [x] como-sair-das-dividas-pouco-dinheiro — organizar as contas com pouca renda
- [x] como-fazer-orcamento-familiar — método simples para o mês fechar
- [x] conta-digital-sem-tarifa — como abrir conta digital gratuita
- [x] como-comecar-a-investir-com-pouco — Tesouro Direto e poupança
- [x] pe-de-meia-poupanca-estudante — como funciona a poupança do estudante
- [x] score-de-credito-como-funciona — o que é o score (Serasa/SPC), como consultar de graça e o que realmente melhora a nota, com base na Lei do Cadastro Positivo
- [x] pis-pasep-antigo-como-sacar-cotas — cotas esquecidas do antigo Fundo PIS/Pasep (contribuições de 1971 a 1988), como consultar e sacar pelo Repis Cidadão ou app FGTS
- [x] consignado-clt-como-funciona — margem de 35% do salário para empréstimo consignado de quem tem carteira assinada, Lei 10.820/2003, diferença do consignado do INSS
- [x] portabilidade-emprestimo-consignado — como trocar o consignado de banco sem perder o desconto em folha, regra do Banco Central e o que comparar antes de portar
- [x] negativacao-indevida-o-que-fazer — quando a negativação no Serasa/SPC é ilegal (dívida inexistente, paga ou sem aviso prévio), Súmulas 359/385/404 do STJ, como contestar de graça e quando cabe indenização
- [ ] golpe-do-pix-devolucao-med-como-funciona — Mecanismo Especial de Devolução (Resolução BCB), prazo para contestar um Pix de golpe e como pedir o bloqueio/devolução (nota: pix-como-usar-com-seguranca já cobre o MED, o prazo de 80 dias e o passo a passo em detalhe; só vale revisitar com ângulo realmente novo)
- [x] cdb-tesouro-direto-poupanca-qual-rende-mais — comparação simples de rendimento para quem tem pouco dinheiro, sem recomendar instituição específica

## MEI e renda extra (categoria: renda-extra)

- [x] como-abrir-mei — passo a passo para virar MEI e vantagens
- [x] das-mei-quanto-custa — valor do DAS, o que ele cobre e o que acontece se atrasar
- [x] limite-faturamento-mei — teto anual, o que fazer ao estourar e quando virar ME
- [x] mei-e-bolsa-familia — ser MEI atrapalha o Bolsa Família?
- [x] como-ganhar-dinheiro-extra — ideias reais de renda extra em 2026
- [x] como-ganhar-dinheiro-na-internet — formas reais e seguras (sem golpe)
- [x] trabalhos-em-casa-para-ganhar-dinheiro — opções de trabalho remoto
- [x] como-vender-online — marketplaces e redes sociais
- [x] renda-extra-para-aposentados — o que a lei permite
- [x] mei-e-carteira-assinada-ao-mesmo-tempo — pode ser MEI e ter carteira assinada ao mesmo tempo? INSS pago nos dois vínculos, FGTS/férias/13º só vêm da CLT, e o que a Lei 7.998/1990 (art. 3º, §4º) diz sobre o seguro-desemprego de quem tem MEI ativo
- [x] declaracao-anual-mei-dasn-simei — DASN-SIMEI: prazo (31 de maio), o que declarar, passo a passo pelo Portal do Empreendedor/app MEI e a multa de 2% ao mês (mínimo R$ 50) por atraso
- [x] mei-nota-fiscal-pessoa-fisica-2027 — notícia: reforma tributária (LC 214/2025, art. 517) acaba com a dispensa de nota fiscal do MEI para consumidor final pessoa física a partir de 2027; Receita simplifica com a Resolução CGSN 195/2026 (DASN-SIMEI como documento fiscal)
- [x] mei-pode-vender-para-outro-estado — MEI e venda interestadual: Nota Fiscal Fácil, DIFAL e o que muda com a reforma tributária na prática do pequeno vendedor online
- [x] mei-pode-ter-dois-cnpjs-ou-abrir-filial — pode um MEI ter mais de um negócio/CNPJ? regras de atividade única, filial e quando compensa abrir uma segunda empresa

---

# Silo secundário: benefícios sociais (manutenção)

Estes clusters **não são prioridade de novos artigos**. Continuam publicados nas mesmas
URLs e devem ser mantidos vivos: atualizar valores/calendário quando mudam, cobrir
notícia relevante e revisar trimestralmente. Só escreva um item `- [ ]` daqui quando o
backlog de `trabalho`, `fgts`, `inss`, `financas` e `renda-extra` estiver vazio.

## Bolsa Família (aprofundar o pilar)

- [x] quem-tem-direito-bolsa-familia — quem tem direito, renda, Regra de Proteção `[quem-tem-direito]`
- [x] valor-do-bolsa-familia-2026 — quanto recebe, adicionais `[valores]`
- [x] como-se-inscrever-cadastro-unico — passo a passo da inscrição `[inscricao]`
- [x] calendario-pagamento-bolsa-familia-2026 — quando cai, por NIS `[pagamento]`
- [x] atualizar-cadastro-unico — atualização, averiguação `[inscricao]`
- [x] bolsa-familia-bloqueado-suspenso-cancelado — o que fazer `[pagamento]`
- [x] consultar-bolsa-familia-pelo-cpf — como consultar o benefício pelo CPF/app `[pagamento]`
- [x] como-sacar-bolsa-familia-caixa-tem — sacar e usar pelo Caixa Tem (Pix, contas) `[pagamento]`
- [x] regra-de-protecao-bolsa-familia — como funciona quando a renda aumenta `[quem-tem-direito]`
- [x] bolsa-familia-carteira-assinada — posso receber trabalhando de carteira? `[quem-tem-direito]`
- [x] beneficio-primeira-infancia — adicional de R$ 150 por criança até 6 anos `[valores]`
- [x] bolsa-familia-mora-sozinho — quem mora sozinho tem direito? (notícia: Portaria MDS 1.199/2026 adia entrevista domiciliar até 2027) `[quem-tem-direito]`
- [x] nao-recebi-bolsa-familia-o-que-fazer — pagamento não caiu na data `[pagamento]`
- [x] calendario-bolsa-familia-2027 — notícia: Portaria MDS nº 1.243/2026 reduz o calendário de pagamento de 10 para até 4 dias úteis por mês a partir de março/2027; janeiro e fevereiro de 2027 seguem tabela de transição própria `[pagamento]`

## CadÚnico (categoria: cadunico)

- [x] o-que-e-cadastro-unico — o que é e para que serve
- [ ] como-fazer-cadastro-unico — primeira inscrição, passo a passo (nota: o passo a passo da inscrição já está coberto em o-que-e-cadastro-unico; só vale revisitar com um ângulo realmente novo)
- [x] beneficios-do-cadastro-unico — quais benefícios o CadÚnico dá direito (Bolsa Família, BPC, Tarifa Social, Gás do Povo, Pé-de-Meia, Minha Casa Minha Vida, ID Jovem, com valor e renda exigida de cada um)
- [x] cadastro-unico-pelo-aplicativo — pré-cadastro e consulta pelo app

## Auxílio Gás (categoria: auxilio-gas)

- [x] gas-do-povo-quem-tem-direito — Auxílio Gás virou Gás do Povo (vale-recarga do botijão), quem tem direito, valor e como retirar `[auxilio-gas-quem-tem-direito-valor]`
- [x] calendario-auxilio-gas — calendário de liberação do vale por ciclo/família (notícia: MDS fixou liberação sempre no dia 10; ciclos por tamanho da família)
- [x] auxilio-gas-como-sacar — passo a passo detalhado de retirada na revenda credenciada

## Tarifa Social de Energia (categoria: tarifa-social)

- [x] tarifa-social-energia-quem-tem-direito — desconto na conta de luz, quem tem direito
- [x] como-pedir-tarifa-social — inscrição automática e como solicitar

---

## Como adicionar novos temas

Acrescente linhas `- [ ] slug — ângulo/keyword \`[subtopico]\`` na categoria certa,
respeitando a prioridade dos silos (trabalho primeiro). Priorize dúvidas reais de alta
busca, que dá para embasar em fonte oficial **e que tenham uma calculadora do lado** —
é a combinação que ranqueia com site novo. Veja em CONTENT_GUIDE.md os temas que
aprovam no AdSense e atraem tráfego, e em CLAUDE.md o "Padrão de ferramenta".
