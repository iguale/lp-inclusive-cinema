# Landing page · Inclusive Cinema · Espaço Petrobras de Cinema

Página das sessões acessíveis e gratuitas do **Inclusive Cinema**, aos sábados, às 11h, no Espaço Petrobras de Cinema (Rua Augusta, 1475, São Paulo). "Ministério da Cultura e Petrobras apresentam". A página mostra as sessões que ainda vão acontecer (hoje, **Papaya** em 12/12 e **Nosso Segredo** em 19/12) e leva ao cadastro.

| Página | Endereço provisório `[CONFIRMAR]` |
|---|---|
| Principal | `iguale.com.br/sessoes-acessiveis/inclusivecinema/` |
| Cadastro: escolha da sessão | `iguale.com.br/sessoes-acessiveis/inclusivecinema/cadastro/` |
| Cadastro: Papaya (12/12) | `iguale.com.br/sessoes-acessiveis/inclusivecinema/cadastro/papaya/` |
| Cadastro: Nosso Segredo (19/12) | `iguale.com.br/sessoes-acessiveis/inclusivecinema/cadastro/nosso-segredo/` |
| Cadastro recebido (obrigado), uma por sessão | `.../cadastro/papaya/obrigado/` e `.../cadastro/nosso-segredo/obrigado/` (fora dos buscadores, `noindex`) |
| Aviso de privacidade | `iguale.com.br/sessoes-acessiveis/inclusivecinema/privacidade/` |
| Declaração de acessibilidade | `iguale.com.br/sessoes-acessiveis/inclusivecinema/acessibilidade/` |

HTML, CSS e JavaScript puro, sem framework e sem etapa de build. As especificações estão no `CLAUDE.md` (seção 0 com as decisões já tomadas). Base técnica e de acessibilidade: LP de *Crime Sem Castigo* (`iguale/lp-crimesemcastigo`, commit `929ceec`).

---

## Atualização de 07/12/2026 (pacote `lp-inclusive-cinema-entrega-2026-12-07.zip`)

A página de **Papaya já está no ar**. Este pacote substitui o anterior inteiro. Para publicar:

1. **Não sobrescreva o seu `assets/js/config.js` sem conferir.** O do pacote vem com `endpoint: "mock"` (modo de teste). Se o servidor já usa a URL real do back-end, mantenha essa URL no `endpoint` do arquivo novo, senão os cadastros deixam de ser gravados. O `config.js` novo também não tem mais `icomUrl`.
2. Suba a pasta `site/` inteira: as mudanças afetam todas as páginas, inclusive `cadastro/papaya/` e `cadastro/papaya/obrigado/`, e também `assets/js/principal.js` e `assets/css/estilos.css`.
3. Limpe o cache do servidor ou da CDN (principalmente de `.js` e `.css`).

**O que mudou desde 04/12:**
- **Corrige o que está no ar em Papaya:** saiu o marcador "[PREENCHER: link do iCom]" do painel de acessibilidade. **Não haverá iCom neste projeto.**
- A seção Contato saiu da página principal.
- A seção Local ganhou os dados de acessibilidade do cinema: rampa, elevador da Sala 2, lugares para cadeira de rodas e banheiros acessíveis. Ganhou também a resposta da dúvida sobre cadeira de rodas. O marcador das linhas de ônibus saiu.
- **Textos revisados:** um assunto por parágrafo e menos repetição de "cadastro". Nos selos, o texto não tem mais "(LSE)".
- **Páginas novas:** a página de Nosso Segredo e as duas páginas de obrigado (`cadastro/<filme>/obrigado/`).
- **Cartazes:** entraram os cartazes dos filmes.

## Entrega de 04/12/2026

Versão fechada para publicação: branch `claude/funny-heisenberg-rvruaf` do repositório `iguale/lp-inclusive-cinema`. O pacote `.zip` traz a pasta `site/` (exatamente o que vai para o servidor) e este README.

**O que está pronto:** as oito páginas (seis mais as duas de "cadastro recebido"), com acessibilidade testada (axe sem erros nos seis contrastes, telas de 320 a 1440 px, teclado, formulário, âncoras). As páginas de cadastro de **Papaya** (já no ar em `iguale.com.br/sessoes-acessiveis/inclusivecinema/cadastro/papaya/`) e de **Nosso Segredo** funcionam sozinhas, sem vínculo com a principal (cabeçalho e links de volta ocultos, seção 0 do `CLAUDE.md`). A de Nosso Segredo segue exatamente o padrão da de Papaya (07/12/2026).

**O que impede abrir ao público** (o desenvolvedor resolve os dois primeiros; os outros dependem da Iguale e do cliente):

1. **Back-end e `endpoint`.** Sem eles, o formulário só simula o envio e nenhum cadastro é gravado (seções 2 e 3).
2. **Endereço definitivo:** `iguale.com.br/sessoes-acessiveis/inclusivecinema/` (a página de Papaya já está no ar nele, 07/12/2026). Já está no `canonical`, `og:url` e `og:image` das páginas.
3. **Aviso de privacidade** (`privacidade/`, link obrigatório do aceite): ainda com controlador, compartilhamento, prazo de guarda e encarregado `[PREENCHER]`, em revisão jurídica. O texto do aceite no formulário já é o final.
4. **Marcadores visíveis.** Tudo que falta aparece na página como `[PREENCHER]`/`[CONFIRMAR]` (lista na seção 5). Desde 07/12/2026, a página principal e as páginas de Papaya e Nosso Segredo não têm mais marcadores visíveis (o do favicon fica num comentário). Ainda há marcadores na política de privacidade (dados jurídicos), na declaração de acessibilidade (contato) e na mensagem de erro do formulário (contato).
5. **Autorização de uso da fonte Petrobras Sans** pelo cliente (seção 4).

## 0. Checklist de publicação (para o desenvolvedor)

> ⚠️ **Antes de tudo:** o formulário está em **modo de teste** (`endpoint: "mock"` em `assets/js/config.js`). Nesse modo, **nenhum cadastro é gravado**: a página só simula a resposta. Não publique para o público sem trocar o `endpoint` pela URL real do back-end (contrato na seção 3).

**Servidor**

- [ ] Publicar como arquivos estáticos na pasta definitiva (provisório: `/inclusivecinema/` de `iguale.com.br`), com HTTPS.
- [ ] O servidor precisa abrir o `index.html` de cada pasta (`cadastro/`, `privacidade/`, `acessibilidade/`) e redirecionar `/inclusivecinema` para `/inclusivecinema/` (com barra), senão os caminhos relativos quebram.
- [ ] **Publicar só:** `index.html`, `cadastro/`, `privacidade/`, `acessibilidade/`, `assets/` e `id_a11y/`. **Não publicar:** `.git/`, `CLAUDE.md`, `README.md`, `LEIA-PRIMEIRO.md`, `materiais/`, `documentos/` (arquivos de trabalho, como o aviso de privacidade em Word para o jurídico). Opcionais (a página não carrega): os `.png`/`.jpg` de `assets/img/logos/` (servem para o e-mail de confirmação) e `regua-rouanet-cor.*`.
- [ ] `assets/js/config.js` com cache curto (ou sem cache), para que trocas de configuração apareçam logo.
- [x] Endereço final `iguale.com.br/sessoes-acessiveis/inclusivecinema/` no `canonical`, `og:url` e `og:image` das páginas.

**Configuração (`assets/js/config.js`, seção 2)**

- [ ] `endpoint`: URL real do back-end. Teste os retornos do contrato (201, 410, 422 e erro) antes de abrir para o público.
- [ ] Conferir `sessoes`: datas, `inicio` e `esgotada`.
- [ ] `inscricoesAbertas`: `true` enquanto houver cadastro; `false` para encerrar.
- [ ] Preencher o que já estiver disponível: `gtmId` (o `youtubeId` não tem efeito: o vídeo convite saiu da página em 05/12/2026). Cada um, quando preenchido, faz sumir o marcador correspondente.
- [ ] Deixar `hoje: ""` (só serve para testes).

**Back-end**

- [ ] Implementar o contrato da seção 3 (gravação, controle das vagas de cada sessão e e-mail de confirmação).
- [ ] Se o back-end ficar em outro domínio: liberar CORS para o domínio da página (`POST`, cabeçalho `Content-Type`).
- [ ] Limitar a taxa de envio por IP (o formulário não tem CAPTCHA, só o campo-armadilha `site`).
- [ ] Respeitar o prazo de guarda definido no aviso de privacidade.

**Serviços externos que a página carrega** (libere-os se o servidor usar Content-Security-Policy)

| Serviço | Para quê | Domínios |
|---|---|---|
| Google Fonts | Inter (reserva da Petrobras Sans, que vem da própria pasta `assets/fonts/`), e Atkinson Hyperlegible só quando ativada no painel | `fonts.googleapis.com`, `fonts.gstatic.com` |
| VLibras | tradução para Libras (plugin oficial) | `vlibras.gov.br`. O plugin baixa partes adicionais ao abrir; se houver CSP, teste no ar e libere o que aparecer bloqueado no console |
| YouTube | vídeo convite, só depois do clique | `www.youtube-nocookie.com` (frame) |
| Google Tag Manager | analytics, só se `gtmId` estiver preenchido | `www.googletagmanager.com` |
| Back-end dos cadastros | envio do formulário | domínio do `endpoint` (`connect-src`) |

**Depois de publicar**

- [ ] Abrir as 8 páginas no ar e conferir que nenhum arquivo dá erro 404.
- [ ] Testar as âncoras de divulgação, por exemplo `.../inclusivecinema/#programacao` e `.../cadastro/papaya/` e `.../cadastro/nosso-segredo/` (e o link antigo `.../cadastro/?sessao=2026-12-12`, que deve levar à página de Papaya).
- [ ] Conferir a prévia de compartilhamento (Open Graph) no depurador do Facebook/WhatsApp e no LinkedIn Post Inspector.
- [ ] Fazer um cadastro real de teste e confirmar a gravação e o e-mail.
- [ ] Testes manuais que faltam (seção 6): Lighthouse, NVDA ou VoiceOver, celulares reais (incluindo VLibras).

---

## 1. Como testar localmente

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000/`. Todos os caminhos são relativos, então a página funciona em qualquer pasta.

## 2. Configuração (`assets/js/config.js`)

| Chave | O que é | Valor atual |
|---|---|---|
| `endpoint` | URL do back-end que recebe os cadastros. `"mock"` simula as respostas | `"mock"` · `[PREENCHER]` |
| `evento` | identificador enviado no campo `evento` | `"inclusive-cinema-2026"` |
| `sessoes` | uma entrada por sessão, com a data `AAAA-MM-DD` como chave: `filme`, `inicio` (data e hora com fuso), `esgotada` e `youtubeId` (só o ID do vídeo convite) | 12/12 Papaya e 19/12 Nosso Segredo, nenhuma esgotada, sem vídeo |
| `gtmId` | ID do Google Tag Manager (`GTM-XXXXXXX`). Vazio = sem analytics | `""` · `[PREENCHER]` |
| `inscricoesAbertas` | `false` esconde os botões de cadastro e o formulário e mostra "O cadastro está encerrado." | `true` |
| `hoje` | só para testes: simula outra data e hora | `""` |

### Sessões automáticas

> **Papaya e Nosso Segredo independentes por enquanto (04/12 e 07/12/2026):** em `cadastro/papaya/` e `cadastro/nosso-segredo/` (e nas páginas de obrigado), o cabeçalho (logo e menu), o atalho "Ir para o menu" e os links "Voltar" e "Cancelar e voltar" estão ocultos, comentados no HTML com a etiqueta `OCULTO-TEMPORARIO`. Para restaurar, procure a etiqueta e descomente. O `<form data-raiz>` mantém os links das mensagens apontando para a página principal.

**Cada sessão tem a sua página de cadastro** (decisão de 04/12/2026): `cadastro/papaya/` e `cadastro/nosso-segredo/`, cada uma com o `<form data-sessao="AAAA-MM-DD">` da sua sessão. `cadastro/` é a página de escolha, com um cartão por sessão que leva à página dela. Os botões "Cadastrar para esta sessão" da página principal levam direto à página da sessão; "Fazer cadastro" leva à escolha.

Os cards de programação, o destaque da abertura, os cartões da escolha e os formulários estão no HTML com o atributo `data-sessao="AAAA-MM-DD"`. O `principal.js` e o `inscricao.js` cruzam com o `config.js`:

- quando chega o `inicio` de uma sessão, ela some da programação, do destaque e da escolha do cadastro, a página dela troca o formulário por "Esta sessão já aconteceu" (com link para as outras), e a seguinte vira **"Próxima sessão"** (destaque na abertura e borda verde no card);
- `esgotada: true` mostra "Vagas esgotadas" no card, no destaque e na escolha, esconde os botões de cadastro dela e troca o formulário da página dela pelo aviso, com link para as sessões ainda abertas;
- sem nenhuma sessão pela frente, a programação, a escolha e as páginas das sessões mostram "As sessões do Inclusive Cinema 2026 terminaram";
- links antigos no formato `cadastro/?sessao=AAAA-MM-DD` são redirecionados para a página da sessão.

Por decisão de 04/12/2026, as sessões já realizadas (28/11 e 05/12) não aparecem na página. Para incluir uma sessão nova: acrescente a entrada em `sessoes`, um card em `index.html` (`.sessao`), um bloco de destaque (`.destaque`), um cartão em `cadastro/index.html` (`.escolha`) e uma pasta `cadastro/<filme>/` copiando a de outra sessão e trocando `title`, `canonical`, Open Graph, `h1`, o resumo da sessão, o `data-sessao` do `<form>`, o `value` do campo escondido `sessoes` e a data do quadro "Informações importantes".

### Modo de teste

Com `endpoint: "mock"`, o formulário não envia nada: espera 1,2 segundo e devolve a resposta escolhida na URL. O JSON que seria enviado aparece no console (`[mock] dados enviados`).

| URL | Resposta simulada |
|---|---|
| `cadastro/papaya/` ou `cadastro/papaya/?simular=ok` | 201 · cadastro recebido |
| `cadastro/papaya/?simular=esgotado` | 410 · a sessão esgotou (o formulário dá lugar ao aviso, com link para as outras sessões) |
| `cadastro/papaya/?simular=invalido` | 422 · erro de validação no e-mail, vindo do servidor |
| `cadastro/papaya/?simular=erro` | 500 · falha (o formulário continua preenchido) |

Vale o mesmo em `cadastro/nosso-segredo/`.

Para testar a troca de sessões, use `?hoje=` em qualquer página, por exemplo `?hoje=2026-12-12T11:00:00-03:00` (Papaya sai, Nosso Segredo vira a próxima) ou `?hoje=2026-12-19T11:00:00-03:00` (aviso de encerramento). Dá para combinar: `cadastro/papaya/?simular=esgotado&hoje=2026-12-08T10:00:00-03:00`.

## 3. Contrato com o back-end (para a equipe de desenvolvimento)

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

O exemplo é fictício e serve só para mostrar o formato.

**Campos:**

- `telefone`: **opcional**. Vai só com números, ou `""` quando não preenchido.
- `sessoes`: uma ou mais datas `AAAA-MM-DD`, só de sessões futuras e não esgotadas.
- `recursos`: um ou mais entre `ad`, `lse`, `libras`. Quando a pessoa marca "Não preciso de recursos de acessibilidade", vai `["nenhum"]`.
- `como_soube`: `instagram`, `whatsapp`, `email`, `site_espaco_petrobras`, `instituicao`, `indicacao`, `outro` ou `""` (não respondido).
- `consentimento_lgpd`: sempre `true` (o formulário não envia sem ele).
- `aceite_novidades`: a caixa de novidades foi retirada do formulário por enquanto (04/12/2026), então vai sempre `false`. Se ela voltar, vai `true` só quando a pessoa marcar.
- `enviado_em`: data e hora do navegador, em ISO 8601 com o fuso da pessoa.
- Não há CPF (decisão de minimização de dados).
- **Anti-spam:** campo-armadilha escondido (`site`). Se vier preenchido, o front-end mostra "Cadastro recebido!" e **não envia nada**. Não há CAPTCHA visual.

**Respostas esperadas:**

| Status | Corpo | O que a página faz |
|---|---|---|
| `201` | `{"status":"ok"}` | mostra "Cadastro recebido!" com o e-mail e a sessão, e oferece as outras sessões abertas |
| `410` | `{"status":"esgotado","sessoes":["2026-12-12"]}` | diz que a sessão esgotou, esconde o formulário e mostra o link para as sessões ainda abertas |
| `422` | `{"status":"invalido","campos":{"email":"mensagem"}}` | volta ao formulário e mostra as mensagens no resumo de erros, ligadas aos campos |
| qualquer outro, ou falha de rede | — | mostra o erro genérico, com o formulário ainda preenchido |

- No `422`, as chaves de `campos` usam os nomes do JSON (`nome`, `email`, `telefone`, `sessoes`, `recursos`, `consentimento_lgpd`). As mensagens aparecem para a pessoa exatamente como vierem: escreva em português claro, dizendo o que fazer.
- **Mesmo e-mail na mesma sessão:** tratar como `201` (idempotente), sem duplicar o cadastro `[CONFIRMAR com o desenvolvedor]`.
- **Responsabilidade do back-end:** gravar o cadastro, controlar as vagas de cada sessão (há limite, e o cadastro garante o lugar: ao atingir o limite, responder `410`), enviar o e-mail de confirmação e respeitar o prazo de guarda do aviso de privacidade.

### E-mail de confirmação

Proposta no Anexo D do `CLAUDE.md` `[CONFIRMAR]`. Envie em texto real, com versão em texto simples, uma coluna, corpo com pelo menos 14 px e links descritivos. Para os logos, use os PNG de `assets/img/logos/` (funcionam melhor que WebP em clientes de e-mail), com texto alternativo.

## 4. Estrutura

```
├── index.html                  # página principal
├── cadastro/index.html         # escolha da sessão (um cartão por sessão)
├── cadastro/papaya/index.html  # formulário da sessão de 12/12
├── cadastro/nosso-segredo/index.html  # formulário da sessão de 19/12
├── privacidade/index.html      # aviso de privacidade (rascunho, revisão jurídica pendente)
├── acessibilidade/index.html   # declaração de acessibilidade
├── assets/
│   ├── css/estilos.css         # tema claro (cores do site do Espaço Petrobras)
│   ├── fonts/                  # Petrobras Sans (Regular, Bold, ExtraBold), arquivos originais do site do cinema
│   ├── js/config.js            # configuração (seção 2)
│   ├── js/principal.js         # sessões automáticas, menu, vídeo em janela, cadastro aberto/encerrado, âncoras, GTM
│   ├── js/inscricao.js         # sessões no formulário, validação, envio, estados, modo de teste
│   ├── js/barra-acessibilidade.js  # barra da Iguale Digital e painel "Acessibilidade" (igual ao de Crime Sem Castigo)
│   ├── img/logos/              # Espaço Petrobras (horizontal, horizontal branco, empilhado), régua Rouanet (P&B e cor), Iguale
│   ├── img/icones/             # AD, LSE e Libras (oficiais, usados como máscara), cadeira de rodas, acessibilidade
│   └── img/og/                 # imagem de compartilhamento 1200×630 (provisória)
├── id_a11y/id_a11y.css         # modos de contraste e opções do painel
├── materiais/                  # insumos recebidos (release, logos, régua). Não publicar
├── CLAUDE.md                   # instruções do projeto
└── LEIA-PRIMEIRO.md            # guia do kit inicial
```

A pasta `referencia/` do kit inicial (código de Crime Sem Castigo) não foi incluída no repositório: o código está em `iguale/lp-crimesemcastigo`, e o próprio kit diz que ela pode ser apagada depois da montagem.

### Identidade visual

Paleta e regras na seção 4 do `CLAUDE.md`. Escolhas feitas na montagem:

- **Verde como texto sobre o cinza-claro:** o verde Petrobras (`#008542`) dá 4,3:1 sobre `#F2F3F5` e reprova em texto comum. Para texto verde sobre o fundo (sobretítulos), a página usa `--verde-escuro` `#006B35` (6,0:1). O verde Petrobras fica em fundos com texto branco (4,7:1), bordas e ícones.
- **Botões:** amarelo `#FDC82F` sempre com texto escuro `#212326` (10,1:1); secundários brancos com borda verde.
- **Classificação indicativa:** cores oficiais com a cor de texto que passa no contraste: livre (L) verde `#0C9447` com branco (4,6:1), em Papaya; 14 anos laranja `#E67824` com texto escuro (5,3:1), em Nosso Segredo. O CSS já tem 10, 12, 16 e 18. O número do selo fica escondido do leitor de tela; a idade aparece sempre em texto ao lado.
- **Marcadores `[PREENCHER]`:** caixa amarela tracejada com texto marrom (7,6:1), para chamar atenção sem confundir com o conteúdo.
- **Logos do Espaço Petrobras:** horizontal (do kit) no cabeçalho; empilhado na seção "Sobre" (gerado a partir do JPG do Drive, com o fundo branco tirado); versão branca do horizontal no rodapé escuro, gerada a partir do original (`[PREENCHER: versão negativa oficial]`). Nos modos alto contraste e preto e amarelo, o logo vira branco automaticamente.
- **Régua:** a oficial colorida (decisão de 05/12/2026), como enviada, numa faixa com o mesmo cinza do fundo da imagem (`#F7F7F7`). A versão em preto e branco também está no repositório (`regua-rouanet-pb.*`).
- **Fonte:** Petrobras Sans, a mesma do site do Espaço Petrobras de Cinema (decisão de 04/12/2026: usar as fontes do cliente sempre que ficar bom). Arquivos `.ttf` originais em `assets/fonts/` (Regular 400, Bold 700, ExtraBold 800), baixados do site do cinema e **sem conversão nem recorte**: a licença proíbe modificá-los sem autorização por escrito da Petrobras. O site usa a Light no corpo; aqui o corpo fica na Regular, mais legível em tela e com baixa visão. Inter fica como reserva (Google Fonts) e cobre a seta "←", que não existe na Petrobras Sans. A opção "Fonte mais legível" do painel continua trocando tudo pela Atkinson Hyperlegible. **Publique a pasta `assets/fonts/`.** Autorização de uso da fonte nesta página: `[CONFIRMAR com o cliente]`.
- **Imagem de compartilhamento:** `og-inclusive-cinema-1200x630.jpg`, montagem provisória só com texto e o logo do cinema, para o link não ficar sem imagem. Trocar pela arte de divulgação quando houver.

## 5. Pendências (`[PREENCHER]` e `[CONFIRMAR]`)

Todos os marcadores aparecem na página, com borda tracejada, até serem trocados.

| Marcador | Onde trocar | Quem envia |
|---|---|---|
| Cartaz de Papaya em resolução maior (o recebido tem 463×662 px; no card fica bom, mas em tela de alta densidade perde nitidez) | `assets/img/filmes/papaya-*` (gerar 320 e 640 px de largura, WebP + JPG, e trocar o `srcset` em `index.html`) | distribuidora/produtora |
| Capacidade (número de vagas) de cada sessão, para o back-end controlar o limite | back-end | cliente |
| Capacidade de cada sessão (para o controle de vagas do back-end; não aparece na página) | back-end | cliente |
| Acesso, banheiro acessível e elevador | `index.html`, "Local" | cliente |
| Logos do Espaço Petrobras em SVG e versão negativa oficial | `assets/img/logos/` | cliente |
| Petrobras Sans: autorização de uso nesta página (os arquivos já estão em `assets/fonts/`) | `assets/css/estilos.css` (`@font-face`) | cliente |
| Régua Rouanet em vetor (SVG/PDF) ou PNG de 3200 px e manual de aplicação | `assets/img/logos/regua-rouanet-*` | cliente |
| Controlador dos dados, compartilhamento, prazo de guarda e contato do encarregado | `privacidade/index.html` | jurídico |
| Revisão do aceite e do aviso de privacidade | `cadastro/index.html` (aceite), `privacidade/index.html` | jurídico |
| Contato para dúvidas (e-mail e/ou WhatsApp) | `acessibilidade/index.html`, `assets/js/inscricao.js` (constante `CONTATO`) | cliente |
| ID do Google Tag Manager | `assets/js/config.js` | Iguale |
| Endpoint do back-end | `assets/js/config.js` | desenvolvedor |
| Endereço final da página | `canonical`, `og:url`, `og:image` nas quatro páginas | Iguale e cliente |
| Favicon | `<head>` das quatro páginas (linha comentada) | Iguale |
| Arte de compartilhamento definitiva | `assets/img/og/` | Iguale |
| Texto final do e-mail de confirmação | `CLAUDE.md`, Anexo D → back-end | Iguale |
| Resultado dos testes com NVDA e VoiceOver | `acessibilidade/index.html` | Iguale |

## 6. Testes feitos

Com Chromium (Playwright) e axe-core 4.10, em 04/12/2026, nas oito páginas (166 verificações automáticas, todas passando):

- **axe** (regras WCAG 2.0/2.1/2.2 A e AA + boas práticas): 0 violações nas oito páginas (incluindo a escolha, as duas páginas de sessão e as duas de obrigado), em cada um dos seis modos de contraste, com as opções do painel ligadas (espaçamento, fonte legível, guia de leitura, destaque de links) e no formulário com os erros à mostra.
- **Reflow:** sem rolagem horizontal em 320, 375, 640 (equivale a 1280 px com zoom de 200%), 768, 1024, 1280 e 1440 px.
- **Sessões automáticas:** em 08/12, duas sessões com Papaya como próxima; em 12/12 às 11h, Papaya sai e Nosso Segredo vira a próxima (programação, destaque e formulário); em 19/12 às 11h, aviso de encerramento na página e no cadastro; na escolha do cadastro, a sessão passada some; na página de uma sessão passada, o formulário dá lugar ao aviso com link para as outras; o link antigo `cadastro/?sessao=` leva à página da sessão.
- **Formulário:** página de cada sessão (h1 com o filme, sem caixas de sessão, envia `sessoes` só com a data dela), envio vazio (resumo com foco e 4 erros, `aria-invalid`, `aria-describedby`, link do resumo leva ao campo), regra "Não preciso" nos dois sentidos, telefone opcional mas validado se preenchido, botão "Enviando…" desabilitado, estados ok (com link para as outras sessões), esgotado (formulário some, link para as outras sessões), inválido (422) e erro, e o JSON conferido contra o contrato (sem CPF).
- **Configuração:** `inscricoesAbertas: false` (também na escolha), `esgotada: true` (card, escolha sem botão e página da sessão com aviso, com axe), `youtubeId` (o `iframe` do `youtube-nocookie.com` só aparece depois do clique; Esc e "Fechar" devolvem o foco ao botão e param o vídeo).
- **Âncoras e teclado:** `#programacao`, `#como-participar` e `#duvidas` abertas pelo endereço param no lugar certo no celular; menu do celular com `aria-expanded` e Esc.
- **Terminologia:** nenhuma ocorrência de "deficiente", "portador", "pessoas especiais", "linguagem de sinais", "MovieReading" ou "casa abre".
- **Revisão visual:** computador, celular, escolha do cadastro, página de Papaya (computador e celular) e alto contraste.

**Ainda falta fazer (manual):** Lighthouse, NVDA ou VoiceOver, e teste em celulares reais, incluindo o widget do VLibras (que é de terceiros e foi bloqueado nos testes automáticos).
