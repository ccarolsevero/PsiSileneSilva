const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const form = document.querySelector("#form-contato");
const statusEl = document.querySelector(".form-status");

toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const nome = String(data.get("nome") || "").trim();
  const email = String(data.get("email") || "").trim();
  const mensagem = String(data.get("mensagem") || "").trim();

  if (!nome || !email || !mensagem) {
    statusEl.textContent = "Preencha nome, e-mail e mensagem para continuar.";
    return;
  }

  const texto = `Olá, Silene. Meu nome é ${nome} (${email}). ${mensagem}`;
  const url = `https://www.instagram.com/silenesilva.psi`;

  statusEl.textContent =
    "Abrindo o Instagram. Cole a mensagem no direct, se quiser.";
  window.open(url, "_blank", "noopener,noreferrer");
  navigator.clipboard?.writeText(texto).catch(() => {});
});
