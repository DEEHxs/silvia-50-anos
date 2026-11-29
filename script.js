
// ========================================
// GALERIA DE FOTOS E LIGHTBOX
// ========================================

const cards = [...document.querySelectorAll(".photo-card")];

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxPlaceholder = document.getElementById("lightboxPlaceholder");
const lightboxCaption = document.getElementById("lightboxCaption");

let current = 0;

function openLightbox(index) {
  if (!lightbox || !cards.length) return;

  current = index;

  const card = cards[current];
  const image = card.dataset.full;
  const caption = card.dataset.caption || "";

  if (lightboxImage) {
    lightboxImage.src = image;
    lightboxImage.alt = caption;
  }

  if (lightboxCaption) {
    lightboxCaption.textContent = caption;
  }

  if (lightboxPlaceholder) {
    lightboxPlaceholder.style.display = "none";
  }

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function nextPhoto(step = 1) {
  if (!cards.length) return;

  current = (current + step + cards.length) % cards.length;
  openLightbox(current);
}

cards.forEach((card, index) => {
  card.addEventListener("click", () => openLightbox(index));
});

document.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);

document.querySelector(".lightbox-next")?.addEventListener("click", () => {
  nextPhoto(1);
});

document.querySelector(".lightbox-prev")?.addEventListener("click", () => {
  nextPhoto(-1);
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox?.classList.contains("active")) return;

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowRight") {
    nextPhoto(1);
  }

  if (event.key === "ArrowLeft") {
    nextPhoto(-1);
  }
});

// ========================================
// DESLIZAR FOTOS NO CELULAR
// ========================================

let touchStartX = 0;

lightbox?.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

lightbox?.addEventListener("touchend", (event) => {
  const touchEndX = event.changedTouches[0].screenX;
  const difference = touchStartX - touchEndX;

  if (Math.abs(difference) > 50) {
    nextPhoto(difference > 0 ? 1 : -1);
  }
}, { passive: true });

// ========================================
// ANIMAÇÕES AO ROLAR A PÁGINA
// ========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observerInstance.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach((element) => {
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
}

// ========================================
// BOTÃO VOLTAR AO TOPO
// ========================================

const backTop = document.getElementById("backTop");

if (backTop) {
  window.addEventListener("scroll", () => {
    backTop.classList.toggle("show", window.scrollY > 600);
  });

  backTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// ========================================
// FORMULÁRIO DE MENSAGEM PELO WHATSAPP
// ========================================

const messageForm = document.getElementById("messageForm");
const messageName = document.getElementById("messageName");
const messageText = document.getElementById("messageText");
const messageCount = document.getElementById("messageCount");
const messageFeedback = document.getElementById("messageFeedback");

const whatsappNumber = "5592985234020";

function showFeedback(text, isError = false) {
  if (!messageFeedback) return;

  messageFeedback.textContent = text;
  messageFeedback.classList.toggle("error", isError);
}

messageText?.addEventListener("input", () => {
  if (messageCount) {
    messageCount.textContent = messageText.value.length;
  }
});

messageForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = messageName?.value.trim() || "";
  const message = messageText?.value.trim() || "";

  if (!name || !message) {
    showFeedback("Preencha seu nome e sua mensagem.", true);
    return;
  }

  const whatsappMessage =
    `Olá! Meu nome é ${name}.\n\n` +
    `Deixo aqui uma mensagem especial para Silvia Rejane:\n\n${message}`;

  const whatsappUrl =
    "https://wa.me/" +
    whatsappNumber +
    "?text=" +
    encodeURIComponent(whatsappMessage);

  showFeedback("Abrindo o WhatsApp...");

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

// ========================================
// COPIAR CHAVE PIX
// ========================================

const pixKeyElement = document.getElementById("pixKey");
const copyPixButton = document.getElementById("copyPixButton");
const pixFeedback = document.getElementById("pixFeedback");

async function copyText(text) {
  // Método moderno de cópia
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  // Alternativa para navegadores que bloqueiam Clipboard API
  const textarea = document.createElement("textarea");

  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  textarea.style.top = "0";
  textarea.setAttribute("readonly", "");

  document.body.appendChild(textarea);
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  let copied = false;

  try {
    copied = document.execCommand("copy");
  } catch (error) {
    copied = false;
  }

  textarea.remove();

  return copied;
}

copyPixButton?.addEventListener("click", async () => {
  const key = pixKeyElement?.textContent.trim();

  if (!key || key === "INSERIR CHAVE PIX AQUI") {
    if (pixFeedback) {
      pixFeedback.textContent = "Insira uma chave PIX válida.";
    }
    return;
  }

  try {
    const copied = await copyText(key);

    if (pixFeedback) {
      pixFeedback.textContent = copied
        ? "Chave PIX copiada com sucesso! ♡"
        : "Não foi possível copiar. Tente novamente.";
    }
  } catch (error) {
    if (pixFeedback) {
      pixFeedback.textContent = "Não foi possível copiar. Tente novamente.";
    }
  }
});
