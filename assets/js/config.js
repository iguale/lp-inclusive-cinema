/*
 * Configuração da landing page · Inclusive Cinema · Espaço Petrobras de Cinema
 * Tudo o que muda entre teste e produção fica aqui. Veja o README.md, seção 2.
 */
window.IC_CONFIG = {
  // URL do back-end que recebe os cadastros (POST JSON, contrato no README, seção 3).
  // "mock" simula as respostas do servidor; use ?simular=ok|esgotado|invalido|erro na URL.
  // [PREENCHER: URL do endpoint]
  endpoint: "mock",

  // Identificador do projeto enviado no campo "evento".
  evento: "inclusive-cinema-2026",

  // Sessões que aparecem na página e no formulário, em ordem de data.
  // A chave é a data (AAAA-MM-DD), a mesma do atributo data-sessao no HTML.
  // - inicio: data e hora de início, com fuso. Quando ela chega, a sessão some da
  //   programação e do formulário, e a seguinte vira "Próxima sessão".
  // - esgotada: true mostra "Vagas esgotadas" no card e desativa a opção no formulário.
  // - youtubeId: só o ID do vídeo convite no YouTube (por exemplo "dQw4w9WgXcQ").
  // As sessões de 28/11 (Ana, En Passant) e 05/12 (Nem toda história de amor acaba em morte)
  // já aconteceram e ficam fora da página, por decisão de 04/12/2026.
  sessoes: {
    "2026-12-12": { filme: "Papaya", inicio: "2026-12-12T11:00:00-03:00", esgotada: false, youtubeId: "" }, // [PREENCHER: ID do vídeo convite]
    "2026-12-19": { filme: "Nosso Segredo", inicio: "2026-12-19T11:00:00-03:00", esgotada: false, youtubeId: "" }
  },

  // Link do atendimento em Libras pelo iCom da Iguale.
  // [PREENCHER: link do iCom da Iguale]
  icomUrl: "",

  // ID do Google Tag Manager (por exemplo "GTM-XXXXXXX"). Vazio = sem analytics.
  // [PREENCHER: ID]
  gtmId: "",

  // false esconde os botões de cadastro e o formulário, e mostra "O cadastro está encerrado."
  inscricoesAbertas: true,

  // Só para testes: simula outra data e hora (ISO 8601, ex.: "2026-12-12T12:00:00-03:00").
  // Também funciona pela URL: ?hoje=2026-12-12T12:00:00-03:00. Deixe vazio em produção.
  hoje: ""
};
