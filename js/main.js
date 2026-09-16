(() => {
  const nav = document.querySelector(".site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelectorAll(".nav-list a");
  const form = document.querySelector(".contact-form");
  const status = document.querySelector(".form-status");
  const submitButton = form?.querySelector('button[type="submit"]');

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  if (form && status) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      status.hidden = false;
      status.className = "form-status";
      status.textContent = "Bezig met versturen…";
      if (submitButton) submitButton.disabled = true;

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        const result = await response.json();

        if (response.ok && result.success) {
          status.className = "form-status is-success";
          status.textContent = "Bedankt! Je bericht is verstuurd.";
          form.reset();
        } else {
          throw new Error(result.message || "Versturen mislukt");
        }
      } catch (error) {
        status.className = "form-status is-error";
        status.textContent = "Versturen lukte niet. Probeer het later opnieuw of mail direct.";
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  const agendaItems = document.querySelectorAll(".agenda-item[data-poster]");
  if (agendaItems.length) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.hidden = true;
    lightbox.innerHTML = `
      <div class="lightbox-backdrop" data-poster-close></div>
      <div class="lightbox-dialog" role="dialog" aria-modal="true" aria-label="Agenda poster">
        <button type="button" class="lightbox-close" data-poster-close aria-label="Sluiten">×</button>
        <img class="lightbox-image" alt="Agenda poster" />
      </div>
    `;
    document.body.appendChild(lightbox);

    const image = lightbox.querySelector(".lightbox-image");
    const close = () => {
      lightbox.hidden = true;
      document.body.classList.remove("lightbox-open");
      image.removeAttribute("src");
    };

    agendaItems.forEach((item) => {
      item.addEventListener("click", () => {
        image.src = item.dataset.poster;
        image.alt = item.getAttribute("aria-label") || "Agenda poster";
        lightbox.hidden = false;
        document.body.classList.add("lightbox-open");
      });
    });

    lightbox.addEventListener("click", (event) => {
      if (event.target.closest("[data-poster-close]")) close();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.hidden && event.key === "Escape") close();
    });
  }
})();
