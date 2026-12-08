# Landing page – Inclusive Cinema · Espaço Petrobras de Cinema

Instruções para montar o projeto no Claude Code. Versão 2 · 04/12/2026 · Iguale. (A versão 1 veio no kit inicial; a 2 registra as decisões da primeira sessão, seção 0.)

**Como usar:** este arquivo fica na raiz do repositório com o nome `CLAUDE.md`, e o Claude Code o lê no início de cada sessão. Para a primeira sessão, use o prompt do arquivo `LEIA-PRIMEIRO.md`.

**Briefing com comentários da equipe:** https://claude.ai/artifact/EwkrjuPayrMtjZ3i8PwRF2. Se este arquivo e o briefing divergirem, vale a decisão mais recente registrada no briefing ou dita na conversa; atualize este arquivo quando isso acontecer.

**Base:** este projeto parte do código final da LP de *Crime Sem Castigo* (mesmo cinema, mesmo formato), que está em `referencia/crime-sem-castigo/`. Reaproveite a base técnica e de acessibilidade de lá; troque conteúdo, identidade visual e régua. Quando o projeto novo estiver montado, a pasta `referencia/` pode ser apagada.

Tudo marcado com `[PREENCHER]` ou `[CONFIRMAR]` ainda não foi definido. **Não invente esses dados:** deixe o marcador visível no HTML e liste todos no README.

---

## 0. Decisões

**Decididas em 04/12/2026 (conversa com Murillo, Iguale).** Elas valem sobre os padrões que estavam aqui:

| Decisão | O que ficou |
|---|---|
| Papel do cadastro | **cadastro para a sessão, com uma página de cadastro para cada sessão** (`cadastro/papaya/`, `cadastro/nosso-segredo/`); `cadastro/` é a escolha do filme. Para ir a mais de uma sessão, a pessoa faz um cadastro em cada página. Os textos dizem "cadastro prévio" (como no vídeo convite de Papaya). **O cadastro garante o lugar, e há limite de vagas** por sessão (confirmado em 04/12/2026); capacidade de cada sessão: `[PREENCHER]` |
| Página de Papaya independente | **por enquanto, `cadastro/papaya/` funciona como página independente, sem vínculo com a LP** (04/12/2026). Já ocultos: cabeçalho (logo e menu), atalho "Ir para o menu", link "Voltar para a página do Inclusive Cinema" e link "Cancelar e voltar". Outros itens podem ser ocultados a pedido. Tudo fica comentado no HTML com a etiqueta `OCULTO-TEMPORARIO`: para voltar, procure a etiqueta e descomente |
| Caixa 2 (autorização do dado de recursos) | **não existe mais** (decidido em 04/12/2026, depois de ter sido feita). O formulário tem só o aceite de LGPD; o JSON não tem `consentimento_recursos` |
| Nome da legenda | **"legenda para surdos e ensurdecidos (LSE)"** em todo o site (confirmado em 04/12/2026). Não usar "legendas descritivas" |
| Caixa "Receber novidades" | **retirada por enquanto** (04/12/2026); o JSON manda `aceite_novidades: false` |
| Sessões já realizadas (28/11 e 05/12) | **não aparecem**. A página mostra só as sessões futuras; cada uma sai da programação e do formulário quando chega a hora de início |
| CPF | **não coletar** |
| Telefone | **opcional** (validado só se preenchido) |
| Classificação de Papaya | **livre** (confirmado em 05/12/2026; o release dizia 10 anos). Selo "L" na cor oficial |
| Horário de retirada dos ingressos | **a partir das 10h** (confirmado em 04/12/2026, como no vídeo convite de Papaya; o release dizia 10h30). Em 07/12/2026: fica fixo, com retirada às 10h e sessão às 11h, em "Como participar", nas dúvidas e nos cadastros; se alguma sessão mudar de horário, ajustar esses textos |
| Texto do aceite | **texto final** em 04/12/2026 (Anexo C): "Li e entendi o aviso de privacidade…", cobre o dado de recursos e o cadastro de criança pelo responsável legal |
| Fonte | **Petrobras Sans**, a do site do cinema, sempre que ficar bom (04/12/2026); corpo em Regular, não Light |
| Endereço do formulário | `cadastro/<filme>/` por sessão; `cadastro/` lista as sessões |
| Elenco e vídeo convite na página | **retirados** (05/12/2026): sem linha de elenco nos cards e sem botão/janela do vídeo convite. O código da janela de vídeo (CSS e `iniciarVideos`) continua, para o caso de voltar; a janela está no histórico do Git (commit `ba98f93`) |
| Visual | **só a listra verde** (amarela retirada em todo o site), **com o comprimento do texto do título** e **botões retangulares com canto arredondado** (`--raio`, 0,5rem), não mais em pílula (05/12/2026). Selos e etiquetas continuam arredondados |
| Página de obrigado | **sim** (05/12/2026): `cadastro/<filme>/obrigado/`, aberta depois do envio aceito (`data-obrigado` no `<form>`), com `noindex`. Mostra o e-mail informado (passado pelo `sessionStorage` e apagado em seguida, nunca no endereço), o resumo da sessão e "Para o dia da sessão". Em Papaya, os links para a LP ficam `OCULTO-TEMPORARIO` |
| Horário genérico | **retirado** (05/12/2026): sem "Sessões aos sábados, às 11h" na abertura da Programação nem nos metadados (descrição e Open Graph), porque pode haver sessões em outros horários. A data e a hora ficam só em cada sessão |
| Selos e recursos | ícone de ingresso em "Entrada gratuita" e de pipoca e refrigerante (desenhos próprios, `assets/img/icones/`); nos cards, cada recurso fica num box, no mesmo padrão dos selos da abertura (05/12/2026) |
| Régua oficial | **versão colorida** (05/12/2026), `assets/img/logos/regua-rouanet-cor.*`. A preto e branco continua em `regua-rouanet-pb.*` |
| Cabeçalho | "Inclusive Cinema" com a **mesma largura do logo** do Espaço Petrobras de Cinema logo acima (07/12/2026) |
| Sigla LSE | **sempre "legenda para surdos e ensurdecidos (LSE)"**, com a sigla no fim, em todo o site, inclusive títulos e metadados (07/12/2026). **Exceção: nos selos**, o texto fica sem "(LSE)", porque o ícone ao lado já mostra a sigla (07/12/2026) |
| Selos | texto **em negrito** em todos os selos (abertura e cards) (07/12/2026) |
| Crédito da Iguale | **logo da Iguale e "Acessibilidade: Iguale" retirados do rodapé** (07/12/2026). Fica só "Página desenvolvida pela Iguale Digital" na lista de links do rodapé |
| Endereço da LP | **`iguale.com.br/sessoes-acessiveis/inclusivecinema/`**, hospedado pela Iguale (a página de Papaya está no ar desde 07/12/2026). Está no `canonical` e no Open Graph |
| Página de Nosso Segredo independente | **igual à de Papaya** (07/12/2026): `cadastro/nosso-segredo/` e o obrigado com os mesmos itens `OCULTO-TEMPORARIO` (cabeçalho, atalho do menu, "Voltar", "Cancelar e voltar", links para a LP) |
| Segmentação dos textos | **revisada em 07/12/2026**: um assunto por parágrafo (Sobre em 2 + 4 parágrafos, sem mudar as palavras aprovadas), menos repetição de "cadastro" na escolha de sessão, nas páginas de sessão, no obrigado e na dúvida; declaração de acessibilidade sem o vídeo convite |
| Linhas de ônibus | **sem lista de linhas** (07/12/2026): fica o texto geral e o link da SPTrans; marcador retirado |
| iCom | **não haverá iCom neste projeto** (07/12/2026): retirados o botão do Contato, o link do painel de acessibilidade em todas as páginas, o trecho da declaração de acessibilidade, `icomUrl` e `iniciarIcom`. A Libras na página fica com o VLibras |
| Seção Contato | **retirada da LP** (07/12/2026). O marcador de contato fica só na declaração de acessibilidade e na mensagem de erro do formulário |
| Acessibilidade do local | **preenchida com os dados do cinema** (07/12/2026): rampa, elevador da Sala 2, 4 lugares para cadeira de rodas (mais na lateral, se preciso) e banheiros acessíveis ao fundo do saguão |
| Sobretítulo da abertura | **"Ministério da Cultura e Petrobras apresentam" retirado** de cima do título (08/12/2026); os créditos ficam na régua oficial do rodapé |
| Apresentação no cabeçalho | **"Ministério da Cultura e Petrobras apresentam" acima do logo do Espaço Petrobras de Cinema**, em negrito, com a mesma largura do logo e um pouco mais de espaço até ele (08/12/2026), em todas as páginas que têm cabeçalho (`.marca__apresenta`). Em Papaya e Nosso Segredo o cabeçalho segue `OCULTO-TEMPORARIO` |
| Pendências de conteúdo | o projeto foi montado com `[PREENCHER]`/`[CONFIRMAR]` visíveis, sem esperar os insumos |

**Ainda em aberto:** nenhuma decisão de estrutura (07/12/2026). Faltam só os dados de conteúdo da seção 10.

## 1. Contexto

- **Projeto:** Inclusive Cinema, dedicado a democratizar a cultura com sessões gratuitas e acessíveis para pessoas com deficiência visual e auditiva.
- **Apresentação:** "Ministério da Cultura e Petrobras apresentam".
- **Local:** Espaço Petrobras de Cinema – Rua Augusta, 1475 – Consolação, São Paulo (SP) – CEP 01301-100. Sala: **Sala 2** (confirmado em 07/12/2026), na seção Local e no endereço dos quadros do cadastro e do obrigado.
- **Sessões:** quatro, sempre aos sábados, às 11h, de 28 de novembro a 19 de dezembro de 2026 (tabela na seção 5.2).
- **Ingresso:** gratuito, com retirada a partir das 10h na bilheteria. Ao retirar o ingresso, a pessoa recebe um voucher para uma pipoca e um refrigerante na bombonière.
- **Recursos:** acessibilidade **aberta** em todas as sessões: audiodescrição no som da sala, legenda para surdos e ensurdecidos (LSE) e janela de Libras na tela. **Não há aplicativo nem fone.** Não mencione MovieReading, aplicativo ou fone na página.
- **Patrocínio:** Petrobras, pelo programa Petrobras Cultural, via Lei Federal de Incentivo à Cultura (Lei Rouanet).
- **Prazo:** hoje (04/12/2026) a sessão de 28/11 já aconteceu e a de 05/12 é no dia seguinte. A LP precisa estar no ar a tempo de divulgar as sessões de **12/12 e 19/12**. Calendário proposto: decisões até 05/12, primeira prévia em 07/12, LP no ar até 09/12 `[CONFIRMAR]`.
- **Fonte dos dados:** release do projeto, em `materiais/release-inclusive-cinema.md`.

## 2. Escopo técnico

- **Stack:** HTML5, CSS e JavaScript puro, sem framework e sem etapa de build. Funciona como arquivos estáticos dentro da pasta da LP, com caminhos relativos.
- **Só front-end:** o back-end (gravação dos cadastros e e-mail de confirmação) fica com a equipe de desenvolvimento. O formulário envia para um endpoint configurável e segue o contrato da seção 7.
- **Configuração em um lugar só:** `assets/js/config.js` reúne `endpoint`, a lista de sessões (data, filme, status), `youtubeId` (se houver vídeo), `gtmId` e `inscricoesAbertas`.
- **Modo de teste:** com `endpoint: "mock"`, o formulário simula as respostas do servidor; `?simular=ok|esgotado|invalido|erro` escolhe qual. `?hoje=AAAA-MM-DDTHH:MM:SS-03:00` simula outra data (para testar a troca de sessões).
- **Status das sessões automático:** a partir de `inicio` de cada sessão no `config.js`, a sessão que já começou some da programação, do destaque da abertura e do formulário, e a primeira futura ganha "Próxima sessão". Sem sessões pela frente, a página mostra o aviso de encerramento. Não é preciso editar o HTML (decisão da seção 0: sessões passadas não aparecem).
- **Reaproveitar de `referencia/crime-sem-castigo/` (já testado com axe sem erros):**
  - barra de acessibilidade e painel "Acessibilidade" completo (tamanho do texto, espaçar o texto, fonte mais legível, guia de leitura, seis contrastes, destacar links, atalhos, "Restaurar tudo"), em `assets/js/barra-acessibilidade.js` e `id_a11y/id_a11y.css`;
  - VLibras (snippet oficial). **Sem iCom neste projeto** (07/12/2026);
  - formulário acessível (`assets/js/inscricao.js`): validação ao enviar, resumo de erros com foco, `aria-invalid` + `aria-describedby`, regra do "Não preciso", campo-armadilha `site`, botão "Enviando…", estados de resposta;
  - janela de vídeo que só carrega o YouTube depois do clique (se houver vídeo);
  - correção de âncoras ao carregar (`corrigirAncoraInicial` em `principal.js`) e **sem `scroll-behavior: smooth`**;
  - cards de recurso com os ícones oficiais (`assets/img/icones/ad.png`, `lse.png`, `libras.png`, usados como máscara);
  - selo de classificação indicativa na cor oficial;
  - seção Local com metrô e ônibus (é o mesmo cinema);
  - README com checklist de publicação e a bateria de testes.
- **Não reaproveitar:** bloco do MovieReading (QR Code, download, dicas, `qrcode-generator`), cartaz em camadas, título em Braille, regra do raio, paleta sépia, régua da Lei Paulo Gustavo, campos `necessidades` e `cpf`.
- **Fontes:** **Petrobras Sans**, a do site do Espaço Petrobras de Cinema, em títulos (ExtraBold), botões (Bold) e corpo (Regular, não a Light do site, por legibilidade). Decisão de 04/12/2026: usar as fontes do cliente sempre que possível e ficar bom, não como regra. Arquivos `.ttf` originais em `assets/fonts/`, sem conversão nem recorte (a licença proíbe modificar sem autorização da Petrobras). Inter fica como reserva. Autorização de uso nesta página: `[CONFIRMAR com o cliente]`.
- **Analytics:** Google Tag Manager só se `gtmId` estiver preenchido. `[PREENCHER: ID]`.

## 3. Estrutura de pastas

```
/                              # raiz = pasta publicada da LP
├── index.html                 # página principal
├── cadastro/index.html        # escolha da sessão
├── cadastro/<filme>/index.html  # formulário de cada sessão
├── privacidade/index.html     # aviso de privacidade (LGPD)
├── acessibilidade/index.html  # declaração de acessibilidade da página
├── assets/
│   ├── css/estilos.css
│   ├── js/config.js
│   ├── js/principal.js
│   ├── js/inscricao.js
│   ├── js/barra-acessibilidade.js
│   ├── img/filmes/            # cartaz de cada filme (WebP + JPG, 2 tamanhos)
│   ├── img/logos/             # Espaço Petrobras, régua Rouanet, Iguale
│   └── img/icones/            # AD, LSE, Libras (oficiais), cadeira de rodas, acessibilidade
├── id_a11y/id_a11y.css        # modos de contraste
├── materiais/                 # insumos recebidos (não publicar)
├── referencia/                # projeto Crime Sem Castigo (não publicar; apagar ao final)
└── README.md                  # publicação, configuração, contrato, pendências, testes
```

## 4. Identidade visual

O visual segue o site do [Espaço Petrobras de Cinema](https://espacopetrobrasdecinema.com.br/): **tema claro**, fundo cinza-claro, verde e amarelo Petrobras como destaques e azul de apoio. As cores são as variáveis do tema do próprio site (lidas em 04/12/2026), com contraste conferido.

| Token | Cor | Uso e contraste |
|---|---|---|
| `--fundo` | `#F2F3F5` | fundo principal; texto `--texto` sobre ele: 14,2:1 |
| `--branco` | `#FFFFFF` | cards e faixas |
| `--texto` | `#212326` | texto principal |
| `--texto-apoio` | `#434549` | texto secundário (9,6:1 sobre branco) |
| `--verde` | `#008542` | destaque principal. Texto branco sobre ele: 4,7:1. Verde como **texto** só sobre branco, nunca sobre `--fundo` (4,3:1, reprova em texto comum) |
| `--amarelo` | `#FDC82F` | botões principais, **sempre com texto `--texto`** (10,1:1). O site usa texto branco no amarelo (1,6:1): não repita |
| `--azul` | `#006298` | links e detalhes; branco sobre ele: 6,6:1 |
| `--escuro` | `#141617` | rodapé; branco 18,2:1, amarelo 11,7:1; verde só em detalhe (3,8:1) |

**Regras:**
- Contraste mínimo de 4,5:1 para texto comum e 3:1 para texto grande e ícones. Nenhuma informação depende só da cor.
- Recalcule o contraste de toda combinação nova antes de usar.
- Os modos de contraste do painel sobrescrevem tudo.
- Sem animações chamativas; respeite `prefers-reduced-motion`.

**Logos do Espaço Petrobras de Cinema** (em `materiais/logos/`): horizontal (`epc-horizontal.webp`, uma linha) e empilhada (`epc-empilhado.webp`, três linhas), com "ESPAÇO" e "DE CINEMA" em preto e "PETROBRAS" em verde. Horizontal no cabeçalho; empilhada na seção "Sobre". `[PREENCHER: versão negativa (branca) e arquivos em SVG]`.

## 5. Página principal (`index.html`)

HTML semântico: `header`, `nav` com `aria-label="Navegação principal"`, `main id="conteudo"`, uma `section` com `h2` por bloco, `footer`. Um único `h1`.

**Menu (âncoras):** Programação · Acessibilidade · Como participar · Sobre · Local · Dúvidas. No celular, botão com `aria-expanded`.

### 5.1 Abertura
- Sobretítulo "Ministério da Cultura e Petrobras apresentam": **retirado da abertura** (08/12/2026). Os créditos ficam na régua do rodapé
- `h1`: "Inclusive Cinema"
- Linha de serviço ("Sábados, às 11h · 28 de novembro a 19 de dezembro de 2026 · Espaço Petrobras de Cinema"): **retirada** a pedido (05/12/2026)
- Texto: "Sessões gratuitas de filmes brasileiros com audiodescrição, legenda para surdos e ensurdecidos e janela de Libras abertas para todo o público, direto na tela e no som da sala."
- Selos: AD, LSE e Libras (ícone + texto) · "Entrada gratuita" · "Pipoca e refrigerante grátis"
- Destaque da próxima sessão (**cartaz**, filme, data, classificação), calculado pelo `config.js`. O cartaz entra sempre no box (pedido de 07/12/2026); ao incluir uma sessão nova, ponha o `<picture class="destaque__cartaz">` dela também.
- Botões: "Fazer cadastro" (leva a `cadastro/`) e "Ver a programação" (âncora).

### 5.2 Programação
- `h2`: "Programação"
- Um card por sessão, em ordem de data, com: data (`<time>`), cartaz (recebidos em 05/12/2026, em `assets/img/filmes/`, WebP + JPG em 2 tamanhos, com texto alternativo descritivo), título, direção, ano · gênero · duração, classificação (selo na cor oficial), sinopse oficial (Anexo A, sem alterar), selos AD, LSE e Libras.
- Status automático: sessões passadas saem da página (seção 0); "Próxima sessão" em destaque. Só 12/12 e 19/12 estão no HTML.

| Data | Filme | Direção | Ano · gênero · duração | Classificação |
|---|---|---|---|---|
| 28/11/2026 (sábado) | Ana, En Passant | Fernanda Salgado | 2026 · animação para adultos · 1h30 | 12 anos |
| 05/12/2026 (sábado) | Nem toda história de amor acaba em morte | Bruno Costa | 2022 · drama · 1h25 | 16 anos |
| 12/12/2026 (sábado) | Papaya | Priscilla Kellen | 2026 · animação infantil · 1h15 | livre (confirmado pela Iguale em 05/12/2026; o release dizia 10 anos) |
| 19/12/2026 (sábado) | Nosso Segredo | Grace Passô | 2026 · drama · 1h48 | 14 anos (confirmado pela Iguale em 07/12/2026) |

Todas às 11h; retirada de ingressos a partir das 10h. Elenco: **retirado da página** (05/12/2026).

### 5.3 Acessibilidade nas sessões
- `h2`: "Acessibilidade nas sessões"
- Abertura: "Em todas as sessões, audiodescrição, legenda para surdos e ensurdecidos e janela de Libras estarão abertas para todo o público, direto na tela e no som da sala, sem precisar de aplicativos ou fones."
- Três cards (box com ícone oficial, nome, texto):
  - **AD · Audiodescrição:** "Narração em áudio na sala que descreve gestos, expressões, figurinos e cenários para pessoas cegas ou com baixa visão."
  - **LSE · Legenda para Surdos e Ensurdecidos:** "Transcrição na tela com diálogos, identificação de personagens, efeitos sonoros e trilha musical."
  - **Libras · Janela de Libras:** "Tradução simultânea em Língua Brasileira de Sinais por um intérprete na tela."
- `h3` "No local": "Haverá uma equipe de recepção para o público e atendimento em Libras no cinema." (confirmado em 05/12/2026; **não haverá bate-papo**). Fica num box de destaque, com borda verde e ícone de acessibilidade (07/12/2026).

### 5.4 Como participar
- `h2`: "Como participar"
- "A entrada é gratuita."
- "Retire seu ingresso na bilheteria do Espaço Petrobras de Cinema a partir das 10h, no dia da sessão."
- "Ao retirar o ingresso, você recebe um voucher para uma pipoca e um refrigerante na bombonière."
- Passo "Faça o cadastro": "A entrada é gratuita, mas as vagas são limitadas. Garanta o seu lugar com antecedência em cada sessão a que quiser assistir." (07/12/2026, sem repetir "cadastro"). Botão conforme a decisão da seção 0. Se `inscricoesAbertas` for `false`, o botão some e entra "O cadastro está encerrado."

### 5.5 Sobre
- `h2`: "Sobre"
- `h3` "Inclusive Cinema" e `h3` "Espaço Petrobras de Cinema", com os textos do Anexo B (montados a partir do release; aprovados em 07/12/2026). Sem logo e sem link para o site do cinema nesse bloco (retirados em 05/12/2026).

### 5.6 Local
- `h2`: "Local"
- "Espaço Petrobras de Cinema" · "Rua Augusta, 1475 – Consolação, São Paulo (SP)".
- `h3` "Como chegar de transporte público", em lista:
  - **Metrô:** "a estação mais próxima é a Consolação (Linha 2-Verde), a cerca de 250 metros do cinema. A estação Paulista (Linha 4-Amarela) é ligada à Consolação por um corredor subterrâneo." (fonte: Radar 360; `[CONFIRMAR]` com o cinema)
  - **Ônibus:** "várias linhas passam pela Avenida Paulista e pela Rua da Consolação, perto do cinema." + link "Consultar linhas e itinerários no site da SPTrans (abre em nova aba)" (sem lista de linhas: decidido em 07/12/2026, porque as linhas mudam e o link da SPTrans fica sempre atualizado)
- Link "Abrir o endereço no Google Maps (abre em nova aba)".
- `h3` "Acessibilidade do local" (dados do cinema, 07/12/2026): **Entrada:** rampa na entrada do cinema e elevador para a Sala 2 · **Cadeira de rodas:** 4 lugares reservados na Sala 2 e espaço na lateral para mais cadeiras, se for preciso · **Banheiros acessíveis:** ao fundo do saguão, o feminino à esquerda de quem entra e o masculino à direita.

### 5.7 Dúvidas frequentes
`details` e `summary`, acessíveis por teclado sem JavaScript:
- **Quem pode participar?** As sessões são abertas a todo o público. (Trecho "com atenção especial…" retirado em 05/12/2026.)
- **O ingresso tem custo?** Não. A entrada é gratuita.
- **Como retiro o ingresso?** Na bilheteria do Espaço Petrobras de Cinema, a partir das 10h, no dia da sessão.
- **Como recebo a pipoca e o refrigerante?** Ao retirar o ingresso, você recebe um voucher para trocar na bombonière.
- **Preciso fazer cadastro?** "Sim. As vagas são limitadas, e o cadastro garante o seu lugar." + "Na programação, use o botão “Cadastrar para esta sessão” do filme que você quer ver. Cada sessão e cada pessoa precisam de um cadastro próprio, e você recebe um e-mail de confirmação." (07/12/2026)
- **Preciso de aplicativo ou fone?** Não. Os recursos de acessibilidade estarão abertos para todo o público, direto na tela e no som da sala.
- **A que horas devo chegar?** A retirada de ingressos começará às 10h, e a sessão começará às 11h.
- **Qual é a classificação indicativa?** Cada filme tem a sua: veja na programação.
- **O cinema tem espaço para cadeira de rodas?** "Sim. A Sala 2 tem 4 lugares reservados para pessoas em cadeira de rodas e espaço na lateral para mais cadeiras, se for preciso." + "A entrada do cinema tem rampa, e a sala tem acesso por elevador. Os banheiros acessíveis ficam ao fundo do saguão." (07/12/2026)

### 5.8 Contato
- **Seção retirada** (07/12/2026). Sem botão do iCom (07/12/2026). O contato continua pendente só na declaração de acessibilidade ("Encontrou alguma barreira…") e na mensagem de erro do formulário.

### 5.9 Rodapé
- **Régua oficial da Lei Rouanet** (`materiais/regua-logos-rouanet-2026.jpg`), aplicada como foi enviada, sem reordenar nem recolorir. Texto alternativo da imagem: "Tem patrocínio Petrobras. Tem Governo do Brasil. Lei Rouanet. Vale-Cultura. Apoio de mídia: Folha de S.Paulo. Patrocínio: Petrobras. Realização: Ministério da Cultura e Governo do Brasil – Do lado do povo brasileiro." `[PREENCHER: régua em SVG/PDF ou PNG 3200 px e manual de aplicação]`
- Sem logo nem crédito "Acessibilidade: Iguale" (retirados em 07/12/2026).
- "Página desenvolvida pela Iguale Digital" · "Acessibilidade desta página" · "Política de privacidade" · "Voltar ao início da página".

## 6. Páginas de cadastro (`cadastro/<filme>/index.html`, uma por sessão)

**Escolha (`cadastro/index.html`):** `h1` "Cadastro para as sessões do Inclusive Cinema", texto "Cada sessão tem o seu próprio cadastro" e um cartão por sessão futura (filme, data, ficha, classificação, botão "Fazer cadastro"). Links antigos `cadastro/?sessao=AAAA-MM-DD` redirecionam para a página da sessão.

**Página da sessão — topo:** "← Voltar para a página do Inclusive Cinema" (oculto em Papaya, seção 0) · sobretítulo "Inclusive Cinema · Espaço Petrobras de Cinema" · `h1` "Cadastro para a sessão acessível de {filme}" · resumo da sessão (data, filme, ficha, classificação e "Audiodescrição aberta no som da sala. Janela de Libras e legenda para surdos e ensurdecidos (LSE) na tela."; o link "Ver as outras sessões" está oculto) · dois parágrafos: "Faça o seu cadastro gratuito para esta sessão. As vagas são limitadas, e o cadastro garante o seu lugar." e "Cada pessoa precisa se cadastrar, e você recebe um e-mail de confirmação." · "Campos marcados com * são obrigatórios." Se a sessão já começou ou esgotou, o formulário dá lugar ao aviso, com link para as sessões ainda abertas.

| Campo | Tipo | Regras |
|---|---|---|
| Nome completo* (`nome`) | text | `autocomplete="name"`, mínimo de 2 palavras |
| E-mail* (`email`) | email | `autocomplete="email"` |
| Telefone com DDD (`telefone`) | tel | opcional (seção 0), sem "(opcional)" no rótulo; envia só números |
| Sessão (`sessoes`) | campo escondido | a data da sessão da página (`<form data-sessao>`); o JSON continua com a lista `sessoes`, com um item |
| Quais recursos de acessibilidade você vai utilizar?* (`recursos`) | `fieldset` de checkboxes | Audiodescrição (AD) · Legenda para surdos e ensurdecidos (LSE) · Libras · Não preciso de recursos de acessibilidade; mesma regra de exclusão e `aria-live` do projeto anterior |
| Como você soube? (`como_soube`) | select, opcional, sem "(opcional)" no rótulo | Instagram · WhatsApp · E-mail · Site do Espaço Petrobras · Instituição ou associação · Indicação · Outro |
| Aceite de LGPD* (`consentimento_lgpd`) | checkbox | texto do Anexo C, com link para `privacidade/` |
| Receber novidades (`aceite_novidades`) | **retirada por enquanto** (seção 0) | o envio manda `false`. Texto, se voltar: "Quero receber novidades sobre outras sessões acessíveis do Espaço Petrobras de Cinema." |
| (anti-spam) `site` | text escondido | como no projeto anterior. Nada de CAPTCHA visual |

**Quadro "Informações importantes"** (antes do botão), nesta ordem: data da sessão, às 11h; retirada a partir das 10h na bilheteria; "A entrada é gratuita."; pipoca e refrigerante de graça, com o voucher entregue na retirada do ingresso; "A audiodescrição estará aberta no som da sala. A janela de Libras e a legenda para surdos e ensurdecidos (LSE) estarão na tela."; e-mail de confirmação e caixa de spam; endereço (sempre o último).

**Botões:** "Enviar cadastro" e "Cancelar e voltar" (oculto em Papaya). Validação, erros e estados iguais aos de `referencia/crime-sem-castigo/` (ok, esgotado, invalido, erro). Mensagem de ok: "Cadastro recebido! Enviamos um e-mail de confirmação para {email}. Se não encontrar, confira a caixa de spam."

## 7. Contrato com o back-end

`POST {config.endpoint}` · `Content-Type: application/json`

```json
{
  "evento": "inclusive-cinema-2026",
  "nome": "Maria da Silva",
  "email": "maria@exemplo.com.br",
  "telefone": "11999999999",
  "sessoes": ["2026-12-12", "2026-12-19"],
  "recursos": ["ad", "lse", "libras"],
  "como_soube": "instagram",
  "consentimento_lgpd": true,
  "aceite_novidades": false,
  "origem": "lp-inclusive-cinema",
  "enviado_em": "2026-12-06T14:03:00-03:00"
}
```

- `recursos`: `["nenhum"]` quando a pessoa não precisa de recursos.
- Respostas: `201 {"status":"ok"}` · `410 {"status":"esgotado","sessoes":["2026-12-12"]}` (sessões sem vaga) · `422 {"status":"invalido","campos":{...}}` · qualquer outra ou falha de rede: **erro**. Duplicidade de e-mail na mesma sessão: o back-end trata como ok (idempotente) `[CONFIRMAR com o desenvolvedor]`.
- O back-end grava o cadastro, controla as vagas de cada sessão (há limite; o cadastro garante o lugar), envia o e-mail de confirmação (Anexo D) e respeita o prazo de guarda do aviso de privacidade.
- Exemplo fictício. Documente o contrato no README.

## 8. Acessibilidade obrigatória (WCAG 2.2 AA)

Tudo o que valia em Crime Sem Castigo continua valendo:
- `lang="pt-BR"`, `title` específico por página, links de atalho para conteúdo e menu.
- Títulos sem saltos, landmarks, listas reais; tudo pelo teclado, foco visível (≥ 2 px com contraste), sem armadilha de foco; áreas de toque ≥ 24×24 px (ideal 44×44).
- Zoom de 200% e tela de 320 px sem rolagem horizontal; confira também 768, 1024, 1280 e 1440 px.
- Imagens informativas com texto alternativo; decorativas com `alt=""`. Ícones de recurso sempre com texto.
- Links dizem para onde levam; links que abrem nova aba avisam no texto.
- Nada pisca mais de 3 vezes por segundo; nada se move sozinho por mais de 5 segundos.
- Testes: axe sem erros nas páginas e nos seis contrastes e com as opções do painel ligadas; Lighthouse (meta 100); NVDA ou VoiceOver; teclado no formulário inteiro; âncoras pelo endereço.

**Terminologia:** "Libras" (é uma língua), "pessoa com deficiência", "pessoa cega", "pessoa surda", "audiodescrição", "legenda para surdos e ensurdecidos (LSE)" (nome usado pelo cliente). Nunca: "portador de deficiência", "deficiente", "pessoas especiais", "linguagem de sinais". Nada de texto inteiro em caixa alta no HTML (use `text-transform`).

**Escrita:** o que vai acontecer nas sessões fica no futuro ("estarão abertos", "começará"). Use "espaço" ou "cinema", não "casa".

## 9. SEO e compartilhamento

- `title`: "Inclusive Cinema · Sessões acessíveis gratuitas · Espaço Petrobras de Cinema"
- `meta description` e `og:description`: "Sessões gratuitas de filmes brasileiros com audiodescrição, legenda para surdos e ensurdecidos e janela de Libras abertas, aos sábados, às 11h, no Espaço Petrobras de Cinema. Programação até 19/12/2026."
- Open Graph e Twitter Card com imagem 1200×630 `[PREENCHER: arte de divulgação ou montagem com os cartazes]` e `og:image:alt`.
- Favicon `[PREENCHER]`.

## 10. Pendências que ficam como marcador

| Marcador | O que falta | Quem envia |
|---|---|---|
| Cartaz de Papaya em resolução maior | o recebido tem 463×662 px (já está na página); Nosso Segredo chegou em boa resolução | distribuidora |
| Capacidade de cada sessão (back-end) | dados do cinema | cliente |
| Logos do Espaço Petrobras em SVG e negativo | arquivos | cliente |
| Petrobras Sans | autorização de uso (arquivos já no projeto) | cliente |
| Régua Rouanet em vetor e manual | arquivos | cliente |
| Controlador, encarregado e prazo de guarda (LGPD) | dados jurídicos | jurídico |
| Revisão do aceite e do aviso de privacidade | texto final | jurídico |
| Contato (declaração de acessibilidade e erro do formulário) | e-mail e/ou WhatsApp | cliente |
| ID do GTM | ID | Iguale |
| Endpoint do back-end | URL | desenvolvedor |
| Texto final do e-mail de confirmação | Anexo D | Iguale |

## 11. Lições do projeto anterior

Decisões que mudaram no meio do caminho em Crime Sem Castigo e geraram retrabalho. Aqui elas já nascem definidas:
- Como cada recurso chega ao público (tela, som da sala, app) definido antes de escrever qualquer texto: muda metadados, cards, dúvidas, formulário e e-mail.
- Imagens com transparência de verdade (o PNG "transparente" com o quadriculado gravado deu trabalho); logos em versão negativa para fundos escuros.
- Botões com texto escuro sobre o amarelo; nenhum texto colorido sem contraste conferido.
- Âncoras do endereço testadas (link de e-mail marketing), sem rolagem suave.
- Textos no futuro para o dia do evento.
- Cada mudança: commit, push, prévia atualizada e testes (axe, telas, formulário).

---

## Anexo A · Sinopses oficiais (do release, sem alteração)

- **Ana, En Passant:** Depois da morte de sua avó, Ana, uma jovem mulher negra franco-brasileira, se vê à deriva na cidade em que nasceu e sempre viveu, isolando-se cada vez mais em seu próprio luto. Seguindo pistas deixadas pela avó, viaja a Belo Horizonte, no Brasil, e lá encontra Alice morando no antigo apartamento de sua avó. No decifrar da cartografia afetiva da cidade e de memórias e conexões ancestrais que as atravessam e são por elas atravessadas, Ana e Alice desvendarão o que significa se tornar quem são.
- **Nem toda história de amor acaba em morte:** Lola é uma jovem surda que se divide entre manter sua companhia de teatro ativa, cuidar da filha e viver seu relacionamento com Sol. No entanto, quando Lola passa a frequentar a casa onde Sol ainda mora com o ex-marido, as coisas entre as duas se tornam um pouco mais complexas. Agora, presos em um triângulo amoroso, os três precisam lidar com as inseguranças e diferenças, além de deixar o orgulho de lado para encontrar uma forma de conviver.
- **Papaya:** Papaya é uma pequena semente de mamão que sonha em voar e viver livre, longe do destino que parece reservado a ela: tornar-se uma árvore como sua mãe. Na tentativa de não criar raízes, ela precisa se movimentar constantemente, embarcando em uma jornada com muitas cores e descobertas. Porém, ao descobrir um segredo da natureza que transforma sua maneira de enxergar o mundo, Papaya fica cara a cara com desafios que colocam seus sonhos à prova. Aos poucos, a sementinha descobre que suas raízes não representam uma prisão, mas podem ser caminhos capazes de conectar vidas e transformar profundamente o mundo ao seu redor.
- **Nosso Segredo:** Uma família negra tenta reconstruir sua rotina após uma perda recente. Enquanto cada um foge do luto à sua maneira, o filho caçula guarda um segredo capaz de encarar as raízes de suas dores e, juntos, descobrirem um novo caminho.

## Anexo B · Textos da seção "Sobre" (montados com frases do release; aprovados em 07/12/2026)

**Inclusive Cinema**

> O Inclusive Cinema é um projeto dedicado a democratizar a cultura com sessões gratuitas e acessíveis para pessoas com deficiência visual e auditiva. Os filmes da mostra contam com acessibilidade aberta: todos os recursos funcionam direto na tela e no som da sala, sem precisar de aplicativos ou fones individuais. O Inclusive Cinema elimina barreiras e garante uma experiência completa de autonomia e acolhimento para o público e seus familiares.

**Espaço Petrobras de Cinema**

> O Espaço Petrobras de Cinema foi inaugurado em 1993 por Adhemar Oliveira e por 30 anos recebeu o patrocínio de instituições financeiras. Desde sua criação, o cinema aposta na exibição de cinematografias independentes do mundo todo, investindo na formação de público e da cinefilia paulistana. Ao longo de sua trajetória, o cinema contabilizou 14 milhões de espectadores, incluindo eventos de pré-estreias e dos projetos Escola no Cinema e Clube do Professor, tornando-se ponto de referência de cinéfilos e vitrine para o audiovisual brasileiro.
>
> A programação do Espaço Petrobras de Cinema mescla filmes alternativos e comerciais, cinema brasileiro e internacional, festivais, pré-estreias e produções premiadas. O cinema conta com o patrocínio da Petrobras, que, por meio do programa Petrobras Cultural, via Lei Federal de Incentivo à Cultura, aposta na cultura como um dos motores da economia do país, no cinema brasileiro e na importância dos festivais.

## Anexo C · LGPD (rascunho de trabalho; revisão jurídica obrigatória antes de ir ao ar)

**Aceite (caixa obrigatória; texto final definido pela Iguale em 04/12/2026):**

> Li e entendi o aviso de privacidade. Se indiquei um recurso de acessibilidade, autorizo a Iguale e o Espaço Petrobras de Cinema a usar essa informação só para preparar meu atendimento e para contar o público sem me identificar. Se o cadastro for de uma criança, autorizo como responsável legal.

"aviso de privacidade" é link para `privacidade/`.

**Aviso de privacidade (`privacidade/index.html`):**

1. **Quem trata os dados:** `[PREENCHER: razão social e CNPJ do controlador]`, com a Iguale como responsável pela acessibilidade e pela página.
2. **Quais dados:** nome, e-mail, telefone, sessões escolhidas, recursos de acessibilidade e como soube da mostra.
3. **Para quê:** organizar as sessões e a acessibilidade, enviar confirmações e avisos sobre as sessões e, de forma agregada e sem identificar ninguém, medir o público do projeto. (Novidades de outras sessões: caixa retirada por enquanto; se voltar, só com a caixa opcional marcada.)
4. **Base legal:** consentimento (Lei 13.709/2018, art. 7º, I).
5. **Compartilhamento:** `[PREENCHER]`. Os dados não são vendidos.
6. **Por quanto tempo:** `[PREENCHER: prazo de guarda]`.
7. **Direitos:** acesso, correção, exclusão e retirada do consentimento a qualquer momento, pelo contato `[PREENCHER: e-mail do encarregado]`.

## Anexo D · E-mail de confirmação (proposta para o back-end; `[CONFIRMAR]`)

**Assunto:** Cadastro confirmado: Inclusive Cinema no Espaço Petrobras de Cinema
**Pré-cabeçalho:** Sessões gratuitas e acessíveis, aos sábados, às 11h

> Olá, {nome}!
>
> Seu cadastro para o Inclusive Cinema está confirmado.
>
> **Suas sessões:** {lista: data, filme e classificação}
> **Horário:** a retirada de ingressos começará às 10h na bilheteria, e a sessão começará às 11h.
> **Onde:** Espaço Petrobras de Cinema – Rua Augusta, 1475 – Consolação, São Paulo (SP).
> **Acessibilidade:** audiodescrição no som da sala, legenda para surdos e ensurdecidos e janela de Libras na tela, abertas para todo o público. Não é preciso aplicativo nem fone.
> **Ingresso:** gratuito, com voucher de pipoca e refrigerante.
>
> Mais informações em `[PREENCHER: endereço da LP]`.
> Dúvidas: `[PREENCHER: contato]`.
>
> Esperamos você!
> Espaço Petrobras de Cinema e Iguale
>
> `[régua de logos com texto alternativo]`

Envie em texto real, com versão em texto simples, uma coluna, corpo com pelo menos 14 px e links descritivos.
