/*
 * Comportamentos comuns: sessões (passadas, esgotadas e próxima), menu no celular,
 * vídeos convite sob clique, cadastro aberto/encerrado, link do iCom,
 * <details> por âncora, correção da âncora inicial e Google Tag Manager.
 * Usado em todas as páginas; cada parte só age se o elemento existir.
 */
(function () {
  "use strict";

  var config = window.IC_CONFIG || {};
  var sessoesConfig = config.sessoes || {};

  /* ---------- Data de referência (a de hoje, ou a simulada para testes) ---------- */
  function agora() {
    var simulada = new URLSearchParams(location.search).get("hoje") || config.hoje || "";
    var d = simulada ? new Date(simulada) : new Date();
    return isNaN(d.getTime()) ? new Date() : d;
  }

  // Uma sessão "passou" quando chega a hora de início dela (config.sessoes[data].inicio).
  function passou(data) {
    var s = sessoesConfig[data];
    var inicio = new Date(s && s.inicio);
    return !isNaN(inicio.getTime()) && agora() >= inicio;
  }
  function esgotada(data) {
    return !!(sessoesConfig[data] && sessoesConfig[data].esgotada);
  }

  // Compartilhado com o inscricao.js
  window.IC = { agora: agora, passou: passou, esgotada: esgotada };

  /* ---------- Sessões: esconde as passadas, marca esgotadas e a próxima ---------- */
  function iniciarSessoes() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".sessao[data-sessao]"));
    var proxima = null;

    cards.forEach(function (card) {
      var data = card.getAttribute("data-sessao");
      // Sessão que não está no config.js ou que já começou: sai da programação
      if (!sessoesConfig[data] || passou(data)) { card.hidden = true; return; }
      if (esgotada(data)) {
        card.classList.add("sessao--esgotada");
        card.querySelectorAll("[data-esgotada-aviso]").forEach(function (el) { el.hidden = false; });
        card.querySelectorAll("[data-sessao-cadastro]").forEach(function (el) { el.hidden = true; });
      }
      if (!proxima) proxima = card;
    });

    cards.forEach(function (card) {
      var ehProxima = card === proxima;
      card.classList.toggle("sessao--proxima", ehProxima);
      card.querySelectorAll("[data-proxima-selo]").forEach(function (el) { el.hidden = !ehProxima; });
    });

    // Destaque da abertura: mostra só o bloco da próxima sessão
    var destaques = document.querySelectorAll(".destaque[data-sessao]");
    destaques.forEach(function (bloco) {
      bloco.hidden = !proxima || bloco.getAttribute("data-sessao") !== proxima.getAttribute("data-sessao");
      var data = bloco.getAttribute("data-sessao");
      if (esgotada(data)) {
        bloco.querySelectorAll("[data-esgotada-aviso]").forEach(function (el) { el.hidden = false; });
        bloco.querySelectorAll("[data-sessao-cadastro]").forEach(function (el) { el.hidden = true; });
      }
    });

    // Página de escolha do cadastro (cadastro/): cada sessão leva à sua página
    document.querySelectorAll(".escolha[data-sessao]").forEach(function (item) {
      var data = item.getAttribute("data-sessao");
      if (!sessoesConfig[data] || passou(data)) { item.hidden = true; return; }
      if (esgotada(data)) {
        item.classList.add("escolha--esgotada");
        item.querySelectorAll("[data-esgotada-aviso]").forEach(function (el) { el.hidden = false; });
        item.querySelectorAll("[data-sessao-cadastro]").forEach(function (el) { el.hidden = true; });
      }
    });

    // Nenhuma sessão pela frente: troca a programação (ou a escolha) pelo aviso de encerramento
    var semSessoes = !Object.keys(sessoesConfig).some(function (d) { return !passou(d); });
    document.querySelectorAll("[data-com-sessoes]").forEach(function (el) { el.hidden = semSessoes; });
    document.querySelectorAll("[data-sem-sessoes]").forEach(function (el) { el.hidden = !semSessoes; });
  }

  /* ---------- Links antigos (cadastro/?sessao=AAAA-MM-DD) levam à página da sessão ---------- */
  function redirecionarSessaoAntiga() {
    var params = new URLSearchParams(location.search);
    var pedida = params.get("sessao");
    if (!pedida) return;
    var link = document.querySelector('.escolha[data-sessao="' + pedida.replace(/[^0-9-]/g, "") + '"] a[data-sessao-cadastro]');
    if (!link) return;
    params.delete("sessao");
    var resto = params.toString();
    location.replace(link.getAttribute("href") + (resto ? "?" + resto : "") + location.hash);
  }

  /* ---------- Menu no celular ---------- */
  function iniciarMenu() {
    var botao = document.querySelector(".menu__botao");
    var lista = document.getElementById("menu-lista");
    if (!botao || !lista) return;
    var celular = window.matchMedia("(max-width: 55.99em)");

    function definir(aberto) {
      botao.setAttribute("aria-expanded", aberto ? "true" : "false");
      lista.classList.toggle("menu__lista--aberta", aberto);
    }
    function atualizar() {
      botao.hidden = !celular.matches;
      definir(false);
    }
    botao.addEventListener("click", function () {
      definir(botao.getAttribute("aria-expanded") !== "true");
    });
    lista.addEventListener("click", function (ev) {
      if (ev.target.closest("a") && celular.matches) definir(false);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && botao.getAttribute("aria-expanded") === "true") {
        definir(false);
        botao.focus();
      }
    });
    if (celular.addEventListener) celular.addEventListener("change", atualizar);
    else celular.addListener(atualizar);
    atualizar();
  }

  /* ---------- Vídeos convite: cada um abre numa janela; o iframe só carrega depois do clique na capa ---------- */
  function iniciarVideos() {
    document.querySelectorAll("dialog[data-video-sessao]").forEach(iniciarJanelaDeVideo);
  }

  function iniciarJanelaDeVideo(janela) {
    var caixa = janela.querySelector("[data-video]");
    var capa = caixa.querySelector("[data-video-capa]");
    var pendente = caixa.querySelector("[data-video-pendente]");
    var titulo = janela.querySelector(".janela__titulo");
    var sessao = sessoesConfig[janela.getAttribute("data-video-sessao")] || {};
    var id = (sessao.youtubeId || "").trim();
    var origem = null;

    function abrir(ev) {
      origem = ev.currentTarget;
      if (typeof janela.showModal === "function") janela.showModal();
      else janela.setAttribute("open", "");
      titulo.focus();
    }
    function fechar() {
      if (typeof janela.close === "function") janela.close();
      else { janela.removeAttribute("open"); aoFechar(); }
    }
    function aoFechar() {
      // para o vídeo: troca o iframe de volta pela capa
      var iframe = caixa.querySelector("iframe");
      if (iframe) iframe.replaceWith(capa);
      if (origem) origem.focus();
    }

    document.querySelectorAll('[data-video-abrir="' + janela.id + '"]').forEach(function (b) { b.addEventListener("click", abrir); });
    janela.querySelector("[data-video-fechar]").addEventListener("click", fechar);
    janela.addEventListener("close", aoFechar);
    // clique no fundo escurecido, fora da caixa, também fecha
    janela.addEventListener("click", function (ev) { if (ev.target === janela) fechar(); });

    if (!id) {
      var idPendente = janela.id + "-pendente";
      capa.setAttribute("aria-disabled", "true");
      capa.setAttribute("aria-describedby", idPendente);
      if (pendente) pendente.id = idPendente;
      return;
    }
    if (pendente) pendente.hidden = true;

    capa.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.className = "video__iframe";
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) +
        "?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=pt&hl=pt-BR";
      iframe.title = janela.getAttribute("data-video-titulo");
      iframe.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      capa.replaceWith(iframe);
      iframe.focus();
    });
  }

  /* ---------- Cadastro aberto ou encerrado ---------- */
  function iniciarCadastro() {
    var aberto = config.inscricoesAbertas !== false;
    document.querySelectorAll("[data-cadastro-aberto]").forEach(function (el) { el.hidden = !aberto; });
    document.querySelectorAll("[data-cadastro-encerrado]").forEach(function (el) { el.hidden = aberto; });
  }

  /* ---------- Link do iCom ---------- */
  /* Página de obrigado: mostra o e-mail que o formulário guardou na sessão do navegador
   * (sessionStorage, nunca no endereço) e apaga o dado logo depois de usar. */
  function preencherEmailConfirmado() {
    var alvo = document.querySelector("[data-email-confirmado]");
    if (!alvo) return;
    try {
      var email = sessionStorage.getItem("ic-email-confirmado");
      if (email) alvo.textContent = email;
      sessionStorage.removeItem("ic-email-confirmado");
    } catch (e) { /* sem sessionStorage: fica o texto genérico */ }
  }

  function iniciarIcom() {
    var url = (config.icomUrl || "").trim();
    document.querySelectorAll("[data-icom]").forEach(function (link) {
      if (url) link.href = url;
      else link.hidden = true;
    });
    document.querySelectorAll("[data-icom-pendente]").forEach(function (m) { m.hidden = !!url; });
  }

  /* ---------- Abre o <details> quando a âncora aponta para dentro dele ---------- */
  function abrirDetalhesDaAncora() {
    if (!location.hash) return;
    var alvo;
    try { alvo = document.querySelector(location.hash); } catch (e) { return; }
    var detalhe = alvo && alvo.closest("details");
    if (detalhe) detalhe.open = true;
  }

  /* ---------- Âncora no endereço (ex.: links de divulgação para #programacao) ----------
     As fontes e as imagens mudam a altura da página depois da primeira rolagem;
     quando tudo carrega, rola de novo até o alvo, se a pessoa ainda não tiver rolado. */
  function corrigirAncoraInicial() {
    if (!location.hash) return;
    var alvo;
    try { alvo = document.querySelector(location.hash); } catch (e) { return; }
    if (!alvo) return;
    var rolouSozinha = false;
    function marcar() { rolouSozinha = true; }
    ["wheel", "touchstart", "keydown"].forEach(function (t) { window.addEventListener(t, marcar, { once: true, passive: true }); });
    function ir() { if (!rolouSozinha) alvo.scrollIntoView({ block: "start", behavior: "instant" }); }
    var fontes = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fontes.then(function () {
      if (document.readyState === "complete") ir();
      else window.addEventListener("load", ir, { once: true });
    });
  }

  /* ---------- Google Tag Manager (só se o ID estiver preenchido) ---------- */
  function iniciarGtm() {
    var id = (config.gtmId || "").trim();
    if (!/^GTM-[A-Z0-9]+$/.test(id)) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + id;
    document.head.appendChild(s);
  }

  function iniciar() {
    redirecionarSessaoAntiga();
    iniciarSessoes();
    iniciarMenu();
    iniciarVideos();
    iniciarCadastro();
    iniciarIcom();
    preencherEmailConfirmado();
    abrirDetalhesDaAncora();
    corrigirAncoraInicial();
    window.addEventListener("hashchange", abrirDetalhesDaAncora);
    iniciarGtm();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
