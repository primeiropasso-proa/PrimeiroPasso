/* ========== PROTEÇÃO DA ÁREA LOGADA ==========
   ============================================= */

(function () {
    let sessao = null;

    try {
        sessao = JSON.parse(localStorage.getItem("pp_sessao"));
    } catch (erro) {
        sessao = null;   // dado corrompido ou armazenamento bloqueado = sem sessão
    }

    if (sessao && sessao.tipo === "usuario") {
        return;   // logado como jovem: pode ver a página
    }

    try {
        // ex.: "curriculo.html" ou "politica-termos-interno.html#termos-de-uso"
        const pagina = window.location.pathname.split("/").pop() + window.location.hash;
        sessionStorage.setItem("pp_destino", pagina);
    } catch (erro) {
        // sem sessionStorage: depois do login vai para o portal
    }

    // replace: a página protegida não fica no "Voltar" do navegador
    window.location.replace("login-usuario.html");
})();
