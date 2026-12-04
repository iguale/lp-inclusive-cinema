/*
 * Formulário de cadastro. Cada sessão tem a sua página (cadastro/<filme>/): o
 * <form data-sessao="AAAA-MM-DD"> diz qual é. Sessão que já começou ou esgotada:
 * o formulário dá lugar ao aviso, com link para as outras sessões abertas.
 * (Sem data-sessao, o formulário mostra caixas de sessão, como na versão anterior.)
 * Também: validação, regra do "Não preciso",
 * envio para config.endpoint (contrato no README) e estados de resposta.
 * Com endpoint "mock", ?simular=ok|esgotado|invalido|erro escolhe a resposta.
 */
(function () {
  "use strict";

  var config = window.IC_CONFIG || {};
  var IC = window.IC || { passou: function () { return false; }, esgotada: function () { return false; } };
  var form = document.getElementById("formulario");
  if (!form) return;

  var resumo = document.getElementById("resumo-erros");
  var resumoLista = resumo.querySelector("ul");
  var estado = document.getElementById("estado");
  var botaoEnviar = document.getElementById("enviar");
  var textoBotao = botaoEnviar.textContent;
  var statusEnvio = document.getElementById("status-envio");
  var avisoRecursos = document.getElementById("aviso-recursos");
  var CONTATO = '<span class="marcador">[PREENCHER: contato]</span>';
  var sessoesConfig = config.sessoes || {};
  // Endereço da página principal, relativo a esta (data-raiz do <form>, ou o link "Voltar" do topo)
  var voltar = document.querySelector("a.voltar");
  var RAIZ = form.getAttribute("data-raiz") || (voltar ? voltar.getAttribute("href") : "../");

  function $(id) { return document.getElementById(id); }
  function soNumeros(v) { return (v || "").replace(/\D/g, ""); }
  function escapar(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function anunciar(regiao, texto) {
    regiao.textContent = "";
    window.setTimeout(function () { regiao.textContent = texto; }, 60);
  }

  /* ---------- Sessões ---------- */
  var sessaoUnica = form.getAttribute("data-sessao") || "";

  // Outras sessões com cadastro possível (não começaram e não estão esgotadas)
  function outrasDisponiveis(exceto) {
    return Object.keys(sessoesConfig).filter(function (d) {
      return exceto.indexOf(d) === -1 && !IC.passou(d) && !IC.esgotada(d);
    });
  }
  function mostrarOutras() {
    var tem = outrasDisponiveis([sessaoUnica]).length > 0;
    document.querySelectorAll("[data-outras-sessoes]").forEach(function (el) { el.hidden = !tem; });
    return tem;
  }

  // Página de uma sessão só: troca o formulário por um aviso se ela passou ou esgotou
  function prepararSessaoUnica() {
    var bloco = document.querySelector("[data-cadastro-aberto]");
    var aviso = document.querySelector("[data-sessao-indisponivel]");
    var tem = mostrarOutras();
    var motivo = "";
    if (!sessoesConfig[sessaoUnica] || IC.passou(sessaoUnica)) {
      motivo = tem ? "Esta sessão já aconteceu. Veja as próximas sessões e faça o cadastro."
                   : "As sessões do Inclusive Cinema 2026 terminaram. Obrigado pelo interesse!";
    } else if (IC.esgotada(sessaoUnica)) {
      motivo = "As vagas para esta sessão estão esgotadas." + (tem ? " Veja as outras sessões com cadastro aberto." : " Obrigado pelo interesse!");
    }
    if (!motivo) return;
    if (bloco) {
      bloco.removeAttribute("data-cadastro-aberto"); // o principal.js não reabre
      bloco.hidden = true;
    }
    if (aviso) {
      aviso.querySelector("[data-indisponivel-texto]").textContent = motivo;
      aviso.hidden = false;
    }
  }

  var opcoesSessao = Array.prototype.slice.call(form.querySelectorAll(".opcao-sessao[data-sessao]"));
  var sessoes = [];

  // Nome curto da sessão para mensagens: "Papaya (12/12)"
  function nomeSessao(data) {
    var s = sessoesConfig[data] || {};
    var p = data.split("-");
    return (s.filme || data) + (p.length === 3 ? " (" + p[2] + "/" + p[1] + ")" : "");
  }

  function prepararSessoes() {
    var pedida = new URLSearchParams(location.search).get("sessao");
    opcoesSessao.forEach(function (opcao) {
      var data = opcao.getAttribute("data-sessao");
      var input = opcao.querySelector("input");
      if (!sessoesConfig[data] || IC.passou(data)) {
        // sessão que já começou (ou fora do config.js): sai do formulário
        opcao.remove();
        return;
      }
      if (IC.esgotada(data)) {
        input.disabled = true;
        opcao.classList.add("opcao-sessao--esgotada");
        opcao.querySelectorAll("[data-esgotada-aviso]").forEach(function (el) { el.hidden = false; });
        return;
      }
      sessoes.push(input);
      if (pedida === data) input.checked = true;
    });

    // Com uma sessão só disponível, ela já vem marcada
    if (sessoes.length === 1) sessoes[0].checked = true;

    // Nenhuma sessão disponível: troca o formulário pelo aviso
    if (!sessoes.length) {
      var temEsgotada = form.querySelector(".opcao-sessao--esgotada");
      var bloco = document.querySelector("[data-cadastro-aberto]");
      var semSessoes = document.querySelector("[data-sem-sessoes-cadastro]");
      if (temEsgotada) {
        estado.innerHTML = '<h2 id="estado-titulo" tabindex="-1">Vagas esgotadas</h2><p>As vagas para as próximas sessões estão esgotadas. Obrigado pelo interesse!</p><p><a href="' + RAIZ + '">Voltar para a página do Inclusive Cinema</a></p>';
        estado.hidden = false;
        form.hidden = true;
        document.querySelectorAll(".obrigatorios").forEach(function (el) { el.hidden = true; });
      } else if (bloco && semSessoes) {
        bloco.setAttribute("data-sem-sessoes", "");
        bloco.removeAttribute("data-cadastro-aberto");
        bloco.hidden = true;
        semSessoes.hidden = false;
      }
    }
  }
  if (sessaoUnica) prepararSessaoUnica();
  else prepararSessoes();

  /* ---------- Recursos: "Não preciso" exclui os outros ---------- */
  var nenhum = $("recurso-nenhum");
  var recursos = Array.prototype.slice.call(form.querySelectorAll('input[name="recursos"]'));
  var outrosRecursos = recursos.filter(function (r) { return r !== nenhum; });

  nenhum.addEventListener("change", function () {
    if (!nenhum.checked) return;
    var desmarcados = outrosRecursos.filter(function (r) { return r.checked; });
    desmarcados.forEach(function (r) { r.checked = false; });
    if (desmarcados.length) anunciar(avisoRecursos, "Os outros recursos de acessibilidade foram desmarcados.");
  });
  outrosRecursos.forEach(function (r) {
    r.addEventListener("change", function () {
      if (r.checked && nenhum.checked) {
        nenhum.checked = false;
        anunciar(avisoRecursos, "A opção Não preciso de recursos de acessibilidade foi desmarcada.");
      }
    });
  });

  /* ---------- Caixa 2: autorização do dado de recursos (só onde existir no HTML) ----------
   * Aparece quando a pessoa marca AD, LSE ou Libras e some (desmarcada) quando nenhum deles
   * está marcado. Fica logo depois dos recursos, então surge à frente do foco. */
  var caixaRecursos = $("consentimento_recursos");
  var grupoCaixaRecursos = form.querySelector("[data-consentimento-recursos]");
  var avisoCaixaRecursos = $("aviso-consentimento-recursos");
  function caixaRecursosVisivel() { return !!grupoCaixaRecursos && !grupoCaixaRecursos.hidden; }
  function atualizarCaixaRecursos(avisar) {
    if (!grupoCaixaRecursos) return;
    var mostrar = outrosRecursos.some(function (r) { return r.checked; });
    if (grupoCaixaRecursos.hidden === !mostrar) return;
    grupoCaixaRecursos.hidden = !mostrar;
    if (!mostrar) caixaRecursos.checked = false;
    if (avisar && avisoCaixaRecursos) {
      anunciar(avisoCaixaRecursos, mostrar
        ? "Abaixo dos recursos, apareceu uma caixa obrigatória de autorização para o uso dessa informação."
        : "A caixa de autorização dos recursos de acessibilidade foi retirada.");
    }
  }
  if (grupoCaixaRecursos) {
    grupoCaixaRecursos.hidden = false; // estado inicial conhecido antes do primeiro cálculo
    atualizarCaixaRecursos(false);
    recursos.forEach(function (r) {
      r.addEventListener("change", function () { atualizarCaixaRecursos(true); });
    });
  }

  /* ---------- Erros ---------- */
  // Campo do servidor -> elemento que recebe o foco e o erro
  function alvoDe(nome) {
    if (nome === "sessoes") return sessoes[0] ? sessoes[0].id : "grupo-sessoes";
    if (nome === "recursos") return "recurso-ad";
    return nome;
  }
  var ROTULOS = {
    sessoes: "Sessões", nome: "Nome completo", email: "E-mail", telefone: "Telefone",
    recursos: "Recursos de acessibilidade", como_soube: "Como você soube",
    consentimento_lgpd: "Aviso de privacidade", consentimento_recursos: "Autorização dos recursos de acessibilidade"
  };

  function camposDo(nome) {
    if (nome === "sessoes") return sessoes;
    if (nome === "recursos") return recursos;
    var el = $(alvoDe(nome));
    return el ? [el] : [];
  }

  function limparErros() {
    resumo.hidden = true;
    resumoLista.innerHTML = "";
    form.querySelectorAll("[aria-invalid]").forEach(function (el) {
      el.removeAttribute("aria-invalid");
      var ids = (el.getAttribute("aria-describedby") || "").split(" ").filter(function (id) { return id && id.indexOf("erro-") !== 0; });
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    });
    form.querySelectorAll(".erro-campo").forEach(function (p) { p.hidden = true; p.textContent = ""; });
    form.querySelectorAll(".grupo--erro").forEach(function (g) { g.classList.remove("grupo--erro"); });
  }

  function mostrarErros(erros) {
    // erros: [{ campo, mensagem }]
    erros.forEach(function (erro) {
      var idErro = "erro-" + erro.campo;
      var p = $(idErro);
      if (p) {
        p.textContent = erro.mensagem;
        p.hidden = false;
      }
      camposDo(erro.campo).forEach(function (el) {
        el.setAttribute("aria-invalid", "true");
        if (p) {
          var ids = (el.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
          if (ids.indexOf(idErro) === -1) ids.push(idErro);
          el.setAttribute("aria-describedby", ids.join(" "));
        }
        var grupo = el.closest("fieldset");
        if (grupo) grupo.classList.add("grupo--erro");
      });

      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + alvoDe(erro.campo);
      a.textContent = (ROTULOS[erro.campo] ? ROTULOS[erro.campo] + ": " : "") + erro.mensagem;
      li.appendChild(a);
      resumoLista.appendChild(li);
    });
    resumo.hidden = false;
    resumo.focus();
  }

  resumoLista.addEventListener("click", function (ev) {
    var a = ev.target.closest("a");
    if (!a) return;
    var alvo = $(a.getAttribute("href").slice(1));
    if (!alvo) return;
    ev.preventDefault();
    alvo.focus();
    alvo.scrollIntoView({ block: "center" });
  });

  /* ---------- Validação (ao enviar, não a cada tecla) ---------- */
  function validar() {
    var erros = [];
    if (!sessaoUnica && !sessoes.some(function (s) { return s.checked; }))
      erros.push({ campo: "sessoes", mensagem: "Marque pelo menos uma sessão." });

    var nome = $("nome").value.trim();
    if (!nome) erros.push({ campo: "nome", mensagem: "Digite o seu nome completo." });
    else if (nome.split(/\s+/).filter(function (p) { return p.length > 0; }).length < 2)
      erros.push({ campo: "nome", mensagem: "Digite o seu nome completo, com nome e sobrenome." });

    var email = $("email").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      erros.push({ campo: "email", mensagem: "Digite um e-mail válido, por exemplo nome@exemplo.com.br." });

    // Telefone é opcional: só valida se a pessoa preencheu
    var tel = soNumeros($("telefone").value);
    if (tel && !/^[1-9][1-9]\d{8,9}$/.test(tel))
      erros.push({ campo: "telefone", mensagem: "Digite um telefone válido, com DDD e só números. Exemplo: 11999999999. Se preferir, deixe em branco." });

    if (!recursos.some(function (r) { return r.checked; }))
      erros.push({ campo: "recursos", mensagem: "Marque pelo menos um recurso de acessibilidade ou a opção “Não preciso de recursos de acessibilidade”." });

    if (caixaRecursosVisivel() && !caixaRecursos.checked)
      erros.push({ campo: "consentimento_recursos", mensagem: "Como você indicou recursos de acessibilidade, marque a autorização para o uso dessa informação." });

    if (!$("consentimento_lgpd").checked)
      erros.push({ campo: "consentimento_lgpd", mensagem: "Para concluir o cadastro, marque que concorda com o aviso de privacidade." });

    return erros;
  }

  /* ---------- Dados no formato do contrato ---------- */
  function agoraComFuso() {
    var d = new Date();
    var off = -d.getTimezoneOffset();
    var sinal = off >= 0 ? "+" : "-";
    function dois(n) { return String(Math.floor(Math.abs(n))).padStart(2, "0"); }
    return d.getFullYear() + "-" + dois(d.getMonth() + 1) + "-" + dois(d.getDate()) +
      "T" + dois(d.getHours()) + ":" + dois(d.getMinutes()) + ":" + dois(d.getSeconds()) +
      sinal + dois(off / 60) + ":" + dois(off % 60);
  }

  function montarDados() {
    function marcados(nome) {
      return Array.prototype.slice.call(form.querySelectorAll('input[name="' + nome + '"]:checked')).map(function (c) { return c.value; });
    }
    var rec = marcados("recursos");
    if (rec.indexOf("nenhum") !== -1) rec = ["nenhum"];
    return {
      evento: config.evento || "inclusive-cinema-2026",
      nome: $("nome").value.trim().replace(/\s+/g, " "),
      email: $("email").value.trim(),
      telefone: soNumeros($("telefone").value),
      sessoes: sessaoUnica ? [sessaoUnica] : marcados("sessoes"),
      recursos: rec,
      como_soube: $("como_soube").value,
      consentimento_lgpd: $("consentimento_lgpd").checked,
      consentimento_recursos: caixaRecursosVisivel() && caixaRecursos.checked, // Caixa 2; false onde ela não existe
      aceite_novidades: !!($("aceite_novidades") && $("aceite_novidades").checked), // caixa retirada por enquanto: envia false
      origem: "lp-inclusive-cinema",
      enviado_em: agoraComFuso()
    };
  }

  /* ---------- Envio ---------- */
  function simular(dados) {
    var opcao = new URLSearchParams(location.search).get("simular") || "ok";
    var respostas = {
      ok: { status: 201, corpo: { status: "ok" } },
      esgotado: { status: 410, corpo: { status: "esgotado", sessoes: dados.sessoes.slice(0, 1) } },
      invalido: { status: 422, corpo: { status: "invalido", campos: { email: "O servidor não aceitou este e-mail. Confira e tente de novo." } } },
      erro: { status: 500, corpo: { status: "erro" } }
    };
    var r = respostas[opcao] || respostas.ok;
    return new Promise(function (resolve) {
      window.setTimeout(function () { resolve({ status: r.status, corpo: r.corpo }); }, 1200);
    });
  }

  function enviar(dados) {
    if (config.endpoint === "mock") {
      if (window.console) console.info("[mock] dados enviados:", dados);
      window.__ultimoEnvio = dados;
      return simular(dados);
    }
    return fetch(config.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(dados)
    }).then(function (resp) {
      return resp.json().catch(function () { return {}; }).then(function (corpo) {
        return { status: resp.status, corpo: corpo };
      });
    });
  }

  function interpretar(r) {
    var s = r.corpo && r.corpo.status;
    if (r.status === 201 && (!s || s === "ok")) return "ok";
    if (r.status === 410) return "esgotado";
    if (r.status === 422) return "invalido";
    return "erro";
  }

  function listaDeSessoes(datas) {
    var nomes = datas.map(nomeSessao);
    if (nomes.length <= 1) return nomes.join("");
    return nomes.slice(0, -1).join(", ") + " e " + nomes[nomes.length - 1];
  }

  function mostrarEstado(tipo, dados, corpo) {
    var titulo, html;
    if (tipo === "ok") {
      titulo = "Cadastro recebido!";
      html = "<p>Enviamos um e-mail de confirmação para <strong>" + escapar(dados.email) + "</strong>. Se não encontrar, confira a caixa de spam.</p>" +
        "<p>" + (sessaoUnica ? "Sessão: " : "Sessões escolhidas: ") + escapar(listaDeSessoes(dados.sessoes)) + ". No dia, retire o seu ingresso na bilheteria a partir das 10h.</p>" +
        (sessaoUnica && outrasDisponiveis(dados.sessoes).length
          ? '<p>Quer ir também a outra sessão? Cada sessão tem o seu cadastro: <a href="../">ver as outras sessões</a>.</p>' : "") +
        '<p><a class="botao botao--secundario" href="' + RAIZ + '">Voltar para a página do Inclusive Cinema</a></p>';
    } else if (tipo === "esgotado" && sessaoUnica) {
      var temOutras = outrasDisponiveis([sessaoUnica]).length > 0;
      titulo = "Vagas esgotadas";
      html = "<p>As vagas para " + escapar(nomeSessao(sessaoUnica)) + " estão esgotadas. O seu cadastro não foi concluído.</p>" +
        (temOutras ? '<p><a class="botao botao--primario" href="../">Ver as sessões com cadastro aberto</a></p>' : "<p>Obrigado pelo interesse!</p>") +
        '<p><a href="' + RAIZ + '">Voltar para a página do Inclusive Cinema</a></p>';
    } else if (tipo === "esgotado") {
      var semVaga = (corpo && Array.isArray(corpo.sessoes) && corpo.sessoes.length) ? corpo.sessoes : dados.sessoes;
      var outras = sessoes.filter(function (s) { return semVaga.indexOf(s.value) === -1; });
      titulo = "Vagas esgotadas";
      html = "<p>As vagas para " + escapar(listaDeSessoes(semVaga)) + " estão esgotadas. O seu cadastro não foi concluído.</p>" +
        (outras.length ? "<p>Você pode escolher outra sessão no formulário abaixo e enviar de novo.</p>" : "<p>Obrigado pelo interesse!</p>") +
        '<p><a href="' + RAIZ + '">Voltar para a página do Inclusive Cinema</a></p>';
      // desmarca e desativa as sessões sem vaga, para a pessoa escolher outra
      semVaga.forEach(function (data) {
        var input = $("sessao-" + data);
        if (!input) return;
        input.checked = false;
        input.disabled = true;
        var opcao = input.closest(".opcao-sessao");
        if (opcao) {
          opcao.classList.add("opcao-sessao--esgotada");
          opcao.querySelectorAll("[data-esgotada-aviso]").forEach(function (el) { el.hidden = false; });
        }
      });
      sessoes = sessoes.filter(function (s) { return !s.disabled; });
      tipo = outras.length ? "erro" : "esgotado"; // com outra sessão disponível, o formulário continua visível
    } else {
      titulo = "Não conseguimos enviar o seu cadastro";
      html = "<p>Não conseguimos enviar o seu cadastro agora. Tente de novo em alguns minutos ou fale com a gente: " + CONTATO + ".</p>" +
        "<p>Os dados que você preencheu continuam no formulário abaixo.</p>";
    }
    estado.innerHTML = '<h2 id="estado-titulo" tabindex="-1">' + titulo + "</h2>" + html;
    estado.hidden = false;
    // No erro (ou esgotado com outra sessão livre), o formulário continua visível; nos outros casos, ele some
    form.hidden = tipo !== "erro";
    if (tipo !== "erro") {
      document.querySelectorAll(".obrigatorios").forEach(function (el) { el.hidden = true; });
    }
    $("estado-titulo").focus();
  }

  var enviando = false;
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    if (enviando) return;
    limparErros();
    estado.hidden = true;

    var erros = validar();
    if (erros.length) {
      mostrarErros(erros);
      return;
    }

    var dados = montarDados();

    // Campo-armadilha preenchido: robô. Simula sucesso sem enviar.
    if ($("site").value) {
      mostrarEstado("ok", dados);
      return;
    }

    enviando = true;
    botaoEnviar.disabled = true;
    botaoEnviar.textContent = "Enviando…";
    anunciar(statusEnvio, "Enviando o seu cadastro. Aguarde.");

    enviar(dados).catch(function () { return { status: 0, corpo: {} }; }).then(function (r) {
      var tipo = interpretar(r);
      enviando = false;
      botaoEnviar.disabled = false;
      botaoEnviar.textContent = textoBotao;
      statusEnvio.textContent = "";
      if (tipo === "invalido") {
        // 422: mostra no resumo os erros que o servidor mandou
        var campos = (r.corpo && r.corpo.campos) || {};
        var lista = Object.keys(campos).map(function (k) { return { campo: k, mensagem: String(campos[k]) }; });
        if (!lista.length) lista = [{ campo: "nome", mensagem: "Confira os dados e tente de novo." }];
        mostrarErros(lista);
        return;
      }
      mostrarEstado(tipo, dados, r.corpo);
    });
  });
})();
