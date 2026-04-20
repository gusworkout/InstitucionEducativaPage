document.addEventListener("DOMContentLoaded", () => {
  const data = window.ofertaAcademica || {};
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");

  const detalle = slug ? data[slug] : null;

  const el = {
    breadcrumbTipo: document.getElementById("breadcrumb-tipo"),
    breadcrumbNombre: document.getElementById("breadcrumb-nombre"),

    badgeTipo: document.getElementById("detalle-tipo"),
    badgeCategoria: document.getElementById("detalle-categoria"),
    nombre: document.getElementById("detalle-nombre"),
    descripcion: document.getElementById("detalle-descripcion"),
    imagen: document.getElementById("detalle-imagen"),

    valor: document.getElementById("detalle-valor"),
    duracion: document.getElementById("detalle-duracion"),
    jornadas: document.getElementById("detalle-jornadas"),
    requisitos: document.getElementById("detalle-requisitos"),

    tituloObtenido: document.getElementById("detalle-titulo-obtenido"),
    resolucion: document.getElementById("detalle-resolucion"),
    perfil: document.getElementById("detalle-perfil"),
    plan: document.getElementById("detalle-plan"),

    btnInscribirme: document.getElementById("btn-inscribirme"),
    btnWhatsapp: document.getElementById("btn-whatsapp"),

    pageTitle: document.getElementById("page-title"),
    pageSubtitle: document.getElementById("page-subtitle"),
    pageMeta: document.getElementById("page-meta")
  };

  function setText(node, value) {
    if (node) node.textContent = value ?? "";
  }

  function setHTML(node, value) {
    if (node) node.innerHTML = value ?? "";
  }

  function safeArray(value) {
    return Array.isArray(value) ? value : [];
  }

  function capitalizarTipo(tipo) {
    if (tipo === "tecnico") return "Programa Técnico";
    if (tipo === "curso") return "Curso Corto";
    return "Oferta Académica";
  }

  function construirPerfil(perfilOcupacional) {
    const items = safeArray(perfilOcupacional);
    if (!items.length) {
      return `
        <div class="empty-state">
          <p>No hay información de perfil ocupacional disponible.</p>
        </div>
      `;
    }

    return `
      <div class="perfil-grid">
        ${items
          .map(
            (item) => `
          <article class="perfil-card-item">
            <div class="perfil-card-icon">
              <i class="bi bi-check2-circle"></i>
            </div>
            <p>${item}</p>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  function construirPlan(planEstudios, tipo) {
    const plan = safeArray(planEstudios);

    if (!plan.length) {
      return `
        <div class="plan-empty">
          <div class="plan-empty-icon">
            <i class="bi bi-journal-text"></i>
          </div>
          <h3>Contenido general</h3>
          <p>
            Este ${tipo === "curso" ? "curso" : "programa"} no tiene módulos detallados cargados todavía.
          </p>
        </div>
      `;
    }

    return `
      <div class="accordion-list">
        ${plan
          .map(
            (bloque, index) => `
          <article class="accordion-item ${index === 0 ? "open" : ""}">
            <button class="accordion-trigger" type="button">
              <span>${bloque.nombre}</span>
              <i class="bi bi-plus-lg accordion-icon"></i>
            </button>
            <div class="accordion-content">
              <ul class="accordion-subjects">
                ${safeArray(bloque.materias)
                  .map(
                    (materia) => `
                  <li>
                    <i class="bi bi-dot"></i>
                    <span>${materia}</span>
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </div>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderNotFound() {
    document.title = "INSTEUPAR | Programa no encontrado";

    setText(el.pageTitle, "Programa no encontrado");
    setText(
      el.pageSubtitle,
      "La información solicitada no está disponible o el enlace no es válido."
    );
    setText(el.pageMeta, "Verifica el enlace o vuelve al catálogo principal.");

    setText(el.breadcrumbTipo, "Detalle");
    setText(el.breadcrumbNombre, "No encontrado");

    setText(el.badgeTipo, "No disponible");
    setText(el.badgeCategoria, "INSTEUPAR");
    setText(el.nombre, "No encontramos este programa o curso");
    setText(
      el.descripcion,
      "Es posible que el enlace sea incorrecto o que aún no se haya cargado la información correspondiente."
    );

    if (el.imagen) {
      el.imagen.src = "assets/images/logo.svg";
      el.imagen.alt = "Logo INSTEUPAR";
    }

    setText(el.valor, "No disponible");
    setText(el.duracion, "No disponible");
    setText(el.jornadas, "No disponible");
    setText(el.requisitos, "No disponible");
    setText(el.tituloObtenido, "No disponible");
    setText(el.resolucion, "No disponible");

    setHTML(
      el.perfil,
      `
      <div class="empty-state">
        <p>No hay perfil ocupacional disponible.</p>
      </div>
    `
    );

    setHTML(
      el.plan,
      `
      <div class="empty-state">
        <p>No hay plan de estudios disponible.</p>
      </div>
    `
    );

    if (el.btnInscribirme) el.btnInscribirme.href = "inscripcion.html";
    if (el.btnWhatsapp) {
      el.btnWhatsapp.href = "https://wa.me/573000000000";
      el.btnWhatsapp.target = "_blank";
      el.btnWhatsapp.rel = "noopener noreferrer";
    }
  }

  function renderDetalle(item) {
    const tipoTexto = capitalizarTipo(item.tipo);
    document.title = `INSTEUPAR | ${item.nombre}`;

    setText(el.pageTitle, item.nombre);
    setText(el.pageSubtitle, item.descripcion);
    setText(
      el.pageMeta,
      `${tipoTexto} · ${item.categoria} · ${item.duracionTexto || item.duracion || ""}`
    );

    setText(el.breadcrumbTipo, tipoTexto);
    setText(el.breadcrumbNombre, item.nombre);

    setText(el.badgeTipo, tipoTexto);
    setText(el.badgeCategoria, item.categoria);
    setText(el.nombre, item.nombre);
    setText(el.descripcion, item.descripcion);

    if (el.imagen) {
      el.imagen.src = item.imagen;
      el.imagen.alt = item.nombre;
    }

    setText(el.valor, item.valorTexto || item.valorSemanal || "No disponible");
    setText(el.duracion, item.duracionTexto || item.duracion || "No disponible");
    setText(el.jornadas, item.jornadas || "No disponible");
    setText(el.requisitos, item.requisitos || "No disponible");
    setText(el.tituloObtenido, item.tituloObtenido || "No disponible");
    setText(el.resolucion, item.resolucion || "No disponible");

    setHTML(el.perfil, construirPerfil(item.perfilOcupacional));
    setHTML(el.plan, construirPlan(item.planEstudios, item.tipo));

    if (el.btnInscribirme) {
      el.btnInscribirme.href = `inscripcion.html?slug=${item.slug}`;
    }

    if (el.btnWhatsapp) {
      const mensaje = encodeURIComponent(
        `Hola, estoy interesado en ${item.nombre}. Quiero recibir más información sobre este ${item.tipo === "curso" ? "curso" : "programa técnico"}.`
      );
      el.btnWhatsapp.href = `https://wa.me/573000000000?text=${mensaje}`;
      el.btnWhatsapp.target = "_blank";
      el.btnWhatsapp.rel = "noopener noreferrer";
    }

    activarAcordeon();
  }

  function activarAcordeon() {
    const items = document.querySelectorAll(".accordion-item");

    items.forEach((item) => {
      const trigger = item.querySelector(".accordion-trigger");
      const content = item.querySelector(".accordion-content");

      if (!trigger || !content) return;

      if (item.classList.contains("open")) {
        content.style.maxHeight = `${content.scrollHeight}px`;
      } else {
        content.style.maxHeight = "0px";
      }

      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");

        items.forEach((otherItem) => {
          otherItem.classList.remove("open");
          const otherContent = otherItem.querySelector(".accordion-content");
          if (otherContent) otherContent.style.maxHeight = "0px";
        });

        if (!isOpen) {
          item.classList.add("open");
          content.style.maxHeight = `${content.scrollHeight}px`;
        }
      });
    });
  }

  function activarNavbar() {
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const siteHeader = document.querySelector(".site-header");

    navToggle?.addEventListener("click", () => {
      navMenu?.classList.toggle("open");
    });

    window.addEventListener("scroll", () => {
      if (!siteHeader) return;
      if (window.scrollY > 18) {
        siteHeader.classList.add("scrolled");
      } else {
        siteHeader.classList.remove("scrolled");
      }
    });
  }

  function activarScrollAnimations() {
    const animatedElements = document.querySelectorAll(".animate-on-scroll");
    if (!animatedElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    animatedElements.forEach((element) => observer.observe(element));
  }

  activarNavbar();
  activarScrollAnimations();

  if (!detalle) {
    renderNotFound();
    return;
  }

  renderDetalle(detalle);
});