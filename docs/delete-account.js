// Guarda anti-clickjacking: GitHub Pages não permite configurar X-Frame-Options/frame-ancestors
// por cabeçalho HTTP, portanto bloqueamos renderização dentro de iframes/frames externos.
if (window.top !== window.self) {
  document.documentElement.textContent = "";
  throw new Error("Frame embedding blocked");
}

(function () {
  const SUPABASE_URL = "https://koatlxtvjtkieqnqhkpb.supabase.co";
  const SUPABASE_KEY = "sb_publishable_hv83PM0tnQijRz_cAR3Ujg_Wi1Z1ZDT";
  const STORAGE_KEY = "lumio_web_delete_auth";
  // URL canônica fixa de retorno OAuth para impedir redirecionamento para origem inesperada.
  const CANONICAL_REDIRECT_URL = "https://omniq-str.github.io/lumio-terms/delete-account.html";

  const stepLoading = document.getElementById("web-step-loading");
  const stepAuth = document.getElementById("web-step-auth");
  const form = document.getElementById("delete-account-form");
  const btnGoogleVerify = document.getElementById("btn-google-verify");
  const btnSwitchGoogle = document.getElementById("btn-switch-google");
  const emailDisplay = document.getElementById("verified-account-email");
  const confirmCheckbox = document.getElementById("confirm-irreversible");
  const btnSubmitDeletion = document.getElementById("btn-submit-deletion");
  const statusRegion = document.getElementById("deletion-status");

  function setStatus(type, text) {
    statusRegion.textContent = "";
    if (!text) return;
    const box = document.createElement("div");
    box.className = type === "success" ? "status-success" : "status-error";
    box.textContent = text;
    statusRegion.appendChild(box);
  }

  function showAuthStep() {
    stepLoading.classList.add("hidden");
    form.classList.add("hidden");
    stepAuth.classList.remove("hidden");
  }

  function showConfirmStep(email) {
    stepLoading.classList.add("hidden");
    stepAuth.classList.add("hidden");
    emailDisplay.textContent = email || "Conta Google autenticada";
    confirmCheckbox.checked = false;
    btnSubmitDeletion.disabled = true;
    form.classList.remove("hidden");
  }

  function scrubOAuthUrlArtifacts() {
    if (window.location.search || window.location.hash) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }

  async function init() {
    const urlParams = new URLSearchParams(window.location.search);
    const oauthError = urlParams.get("error");
    if (oauthError) {
      scrubOAuthUrlArtifacts();
      setStatus("error", "A verificação com o Google foi cancelada ou não pôde ser concluída. Tente novamente ou use o e-mail support.lumioai@gmail.com.");
    }

    const createClient = window.supabase && typeof window.supabase.createClient === "function"
      ? window.supabase.createClient
      : null;

    if (!createClient) {
      scrubOAuthUrlArtifacts();
      stepLoading.classList.add("hidden");
      setStatus("error", "Não foi possível carregar o módulo seguro de autenticação. Verifique sua conexão, desative bloqueadores ou envie seu pedido para support.lumioai@gmail.com.");
      return;
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: {
        flowType: "pkce",
        detectSessionInUrl: true,
        persistSession: true,
        autoRefreshToken: false,
        storage: window.sessionStorage,
        storageKey: STORAGE_KEY,
      },
    });

    async function clearLocalWebSession() {
      try {
        await supabase.auth.signOut({ scope: "local" });
      } catch {
        // Ignora erro local e garante remoção do storage.
      }
      try {
        window.sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignora indisponibilidade de sessionStorage.
      }
    }

    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        await clearLocalWebSession();
        showAuthStep();
        setStatus("error", "Não foi possível validar sua sessão Google. Tente entrar novamente.");
      } else if (data && data.session && data.session.user) {
        if (data.session.user.is_anonymous) {
          await clearLocalWebSession();
          showAuthStep();
          setStatus("error", "A exclusão pela web é exclusiva para contas vinculadas com Login com Google.");
        } else {
          showConfirmStep(data.session.user.email);
        }
      } else {
        showAuthStep();
      }
    } catch {
      await clearLocalWebSession();
      showAuthStep();
      setStatus("error", "Não foi possível inicializar a verificação de conta. Tente novamente ou use o e-mail support.lumioai@gmail.com.");
    } finally {
      // Garante remoção de códigos PKCE, state ou fragmentos da barra de endereço mesmo após erro.
      scrubOAuthUrlArtifacts();
    }

    btnGoogleVerify.addEventListener("click", async () => {
      setStatus("", "");
      btnGoogleVerify.disabled = true;
      try {
        const { error: oauthErr } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: CANONICAL_REDIRECT_URL,
            queryParams: { prompt: "select_account" },
          },
        });
        if (oauthErr) {
          btnGoogleVerify.disabled = false;
          setStatus("error", "Não foi possível iniciar o login com o Google. Tente novamente.");
        }
      } catch {
        btnGoogleVerify.disabled = false;
        setStatus("error", "Erro de conexão ao iniciar verificação com o Google.");
      }
    });

    btnSwitchGoogle.addEventListener("click", async () => {
      setStatus("", "");
      await clearLocalWebSession();
      showAuthStep();
    });

    confirmCheckbox.addEventListener("change", () => {
      btnSubmitDeletion.disabled = !confirmCheckbox.checked;
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!confirmCheckbox.checked) return;

      btnSubmitDeletion.disabled = true;
      btnSwitchGoogle.disabled = true;
      const originalLabel = btnSubmitDeletion.textContent;
      btnSubmitDeletion.textContent = "Excluindo conta e dados…";
      setStatus("", "");

      try {
        const { data: current } = await supabase.auth.getSession();
        const token = current && current.session ? current.session.access_token : null;
        if (!token) {
          await clearLocalWebSession();
          showAuthStep();
          setStatus("error", "Sua verificação expirou. Entre novamente com sua Conta Google para confirmar a exclusão.");
          return;
        }

        const response = await fetch(`${SUPABASE_URL}/functions/v1/web-delete-account`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
            "apikey": SUPABASE_KEY,
          },
          body: JSON.stringify({ confirm: true }),
        });

        let payload = null;
        try {
          payload = await response.json();
        } catch {
          payload = null;
        }

        if (!response.ok || !payload || payload.deleted !== true) {
          const message = payload && typeof payload.error === "string" && payload.error.trim().length > 0
            ? payload.error
            : "Não foi possível concluir a exclusão agora. Tente novamente ou escreva para support.lumioai@gmail.com.";
          setStatus("error", message);
          btnSubmitDeletion.disabled = !confirmCheckbox.checked;
          btnSwitchGoogle.disabled = false;
          btnSubmitDeletion.textContent = originalLabel;
          return;
        }

        await clearLocalWebSession();
        form.classList.add("hidden");
        stepAuth.classList.add("hidden");
        setStatus(
          "success",
          "Sua conta Lumio AI e todos os dados vinculados no servidor foram excluídos permanentemente. Caso possua assinatura recorrente na Google Play Store, lembre-se de cancelá-la nas assinaturas da loja, e desinstale o aplicativo se ainda estiver no aparelho."
        );
      } catch {
        setStatus("error", "Erro de rede ao enviar a solicitação. Verifique sua conexão e tente novamente ou escreva para support.lumioai@gmail.com.");
        btnSubmitDeletion.disabled = !confirmCheckbox.checked;
        btnSwitchGoogle.disabled = false;
        btnSubmitDeletion.textContent = originalLabel;
      }
    });
  }

  init();
})();
