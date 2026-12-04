/* ============================================================================
   LÓGICA DEL PORTAFOLIO
   No necesitas editar este archivo para cambiar tu información:
   todo el contenido vive en "contenido.js".
   ========================================================================== */

(function () {
  "use strict";

  const D = window.PORTAFOLIO || {};
  const perfil = D.perfil || {};

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const esc = (valor) =>
    String(valor ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  const icono = (nombre, extra = "") =>
    `<svg class="ico ${extra}" aria-hidden="true"><use href="#i-${esc(nombre)}"></use></svg>`;

  const hay = (valor) =>
    Array.isArray(valor) ? valor.length > 0 : Boolean(valor && String(valor).trim());

  const nombreCompleto = [perfil.nombre, perfil.apellido].filter(hay).join(" ").trim() || "Mi portafolio";
  const email = perfil.email || "";

  /* Título y metadatos según tu información */
  const tituloSitio = hay(perfil.nombre)
    ? `${nombreCompleto} — ${perfil.rol || "Portafolio"}`
    : "Mi portafolio";
  document.title = tituloSitio;

  const descripcionSitio = hay(perfil.frase)
    ? perfil.frase
    : `${perfil.rol || "Portafolio"} de ${nombreCompleto}.`;

  const metaDescripcion = $('meta[name="description"]');
  if (metaDescripcion) metaDescripcion.setAttribute("content", descripcionSitio);

  const ogTitulo = $('meta[property="og:title"]');
  if (ogTitulo) ogTitulo.setAttribute("content", tituloSitio);

  const ogDescripcion = $('meta[property="og:description"]');
  if (ogDescripcion) ogDescripcion.setAttribute("content", descripcionSitio);

  const ogImagen = $('meta[property="og:image"]');
  if (ogImagen && hay(perfil.foto)) ogImagen.setAttribute("content", perfil.foto);

  /* ------------------------------------------------------------------ */
  /* SweetAlert2                                                        */
  /* ------------------------------------------------------------------ */
  const tieneSwal = () => typeof window.Swal !== "undefined";

  function aviso(opciones) {
    const base = {
      customClass: { popup: "swal-personalizado" },
      confirmButtonText: "Entendido",
      buttonsStyling: false,
      reverseButtons: true
    };
    if (!tieneSwal()) {
      window.alert([opciones.title, opciones.text].filter(Boolean).join("\n\n"));
      return;
    }
    return window.Swal.fire(Object.assign(base, opciones));
  }

  function toast(titulo, tipo = "success") {
    if (!tieneSwal()) return;
    window.Swal.fire({
      toast: true,
      position: "bottom-end",
      icon: tipo,
      title: titulo,
      showConfirmButton: false,
      timer: 2400,
      timerProgressBar: true,
      customClass: { popup: "swal-toast" }
    });
  }

  /* ------------------------------------------------------------------ */
  /* Navegación, tema y menú móvil                                      */
  /* ------------------------------------------------------------------ */
  $("#nav-monograma").textContent = perfil.iniciales || (perfil.nombre || "P").charAt(0).toUpperCase();
  $("#nav-nombre").textContent = perfil.nombre || "Portafolio";
  $("#footer-nombre").textContent = nombreCompleto;
  $("#anio").textContent = new Date().getFullYear();

  const botonTema = $("#boton-tema");

  const actualizarFavicon = () => {
    const enlace = document.querySelector('link[rel="icon"]');
    if (!enlace) return;
    const raiz = getComputedStyle(document.documentElement);
    const acento = raiz.getPropertyValue("--acento").trim() || "#c9f75a";
    const tinta = raiz.getPropertyValue("--acento-tinta").trim() || "#0b0d07";
    const inicial = ((perfil.iniciales || perfil.nombre || "P").trim().charAt(0) || "P").toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="${acento}"/><text x="50" y="68" font-family="Arial,sans-serif" font-size="52" font-weight="700" text-anchor="middle" fill="${tinta}">${inicial}</text></svg>`;
    enlace.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  };

  const aplicarEtiquetaTema = () => {
    const esClaro = document.documentElement.dataset.tema === "claro";
    botonTema.setAttribute("aria-label", esClaro ? "Cambiar a tema oscuro" : "Cambiar a tema claro");
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", esClaro ? "#f5f4ef" : "#08090b");
    actualizarFavicon();
  };
  aplicarEtiquetaTema();

  botonTema.addEventListener("click", () => {
    const nuevo = document.documentElement.dataset.tema === "claro" ? "oscuro" : "claro";
    document.documentElement.dataset.tema = nuevo;
    try { localStorage.setItem("tema", nuevo); } catch (e) {}
    aplicarEtiquetaTema();
  });

  const botonMenu = $("#boton-menu");
  const cerrarMenu = () => {
    document.body.classList.remove("menu-abierto");
    botonMenu.setAttribute("aria-expanded", "false");
    botonMenu.setAttribute("aria-label", "Abrir menú");
  };

  botonMenu.addEventListener("click", () => {
    const abierto = document.body.classList.toggle("menu-abierto");
    botonMenu.setAttribute("aria-expanded", String(abierto));
    botonMenu.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });

  $$("#nav-menu a").forEach((enlace) => enlace.addEventListener("click", cerrarMenu));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarMenu(); });
  window.addEventListener("resize", () => { if (window.innerWidth > 860) cerrarMenu(); });

  const nav = $("#nav");
  const volverArriba = $("#volver-arriba");
  let pendiente = false;

  const alDesplazar = () => {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 12);
    volverArriba.classList.toggle("visible", y > 650);
    pendiente = false;
  };

  window.addEventListener("scroll", () => {
    if (!pendiente) {
      pendiente = true;
      window.requestAnimationFrame(alDesplazar);
    }
  }, { passive: true });
  alDesplazar();

  volverArriba.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ------------------------------------------------------------------ */
  /* Redes sociales                                                     */
  /* ------------------------------------------------------------------ */
  const redes = Array.isArray(perfil.redes) ? perfil.redes.filter((r) => hay(r.url)) : [];

  const htmlRedes = (clase) =>
    redes.map((r) => {
      const externo = /^https?:/i.test(r.url);
      return `<a class="${clase}" href="${esc(r.url)}"${externo ? ' target="_blank" rel="noopener noreferrer"' : ""} aria-label="${esc(r.nombre)}" title="${esc(r.nombre)}">${icono(r.icono || "globo")}</a>`;
    }).join("");

  if (redes.length) {
    $("#hero-redes").innerHTML = htmlRedes("icono-boton");
    $("#contacto-redes").innerHTML = htmlRedes("icono-boton");
  } else {
    $("#hero-redes").remove();
    $("#contacto-redes").remove();
  }

  /* ------------------------------------------------------------------ */
  /* Hero                                                               */
  /* ------------------------------------------------------------------ */
  if (hay(perfil.disponibilidad)) {
    $("#hero-disponibilidad").innerHTML = `<span class="punto" aria-hidden="true"></span><span>${esc(perfil.disponibilidad)}</span>`;
  } else {
    $("#hero-disponibilidad").remove();
  }

  $("#hero-nombre").innerHTML = hay(perfil.apellido)
    ? `${esc(perfil.nombre)} <span>${esc(perfil.apellido)}</span>`
    : esc(perfil.nombre || "");

  $("#hero-rol").textContent = perfil.rol || "";
  $("#hero-frase").textContent = perfil.frase || "";
  $("#hero-ubicacion").textContent = perfil.ubicacion || "";
  $("#hero-estado-flotante").textContent = perfil.estadoCorto || "Abierto a oportunidades";

  if (!hay(perfil.frase)) $("#hero-frase").remove();
  if (!hay(perfil.ubicacion)) $(".flotante--ubicacion").remove();

  const foto = $("#hero-foto");
  if (hay(perfil.foto)) foto.src = perfil.foto;
  foto.alt = nombreCompleto === "Mi portafolio" ? "Foto de perfil" : `Retrato de ${nombreCompleto}`;

  const botonCv = $("#hero-cv");
  if (hay(perfil.cv)) {
    botonCv.href = perfil.cv;
    botonCv.hidden = false;
  } else {
    botonCv.remove();
  }

  const stats = Array.isArray(perfil.stats) ? perfil.stats.filter((s) => hay(s.valor)) : [];
  if (stats.length) {
    $("#hero-stats").innerHTML = stats
      .map((s) => `<div><dt>${esc(s.etiqueta)}</dt><dd>${esc(s.valor)}</dd></div>`)
      .join("");
  } else {
    $("#hero-stats").remove();
  }

  /* ------------------------------------------------------------------ */
  /* Marquesina                                                         */
  /* ------------------------------------------------------------------ */
  const palabras = (Array.isArray(D.marquesina) ? D.marquesina : []).filter(hay);
  if (palabras.length) {
    const grupo = `<div class="marquesina__grupo">${palabras
      .map((p) => `<span class="marquesina__item">${esc(p)}</span>`)
      .join("")}</div>`;
    $("#marquesina").innerHTML = grupo + grupo.replace('class="marquesina__grupo"', 'class="marquesina__grupo" aria-hidden="true"');
  } else {
    $(".marquesina").remove();
  }

  /* ------------------------------------------------------------------ */
  /* Sobre mí                                                           */
  /* ------------------------------------------------------------------ */
  const sobre = D.sobreMi || {};
  const parrafos = Array.isArray(sobre.parrafos) ? sobre.parrafos.filter(hay) : [];

  if (parrafos.length) {
    $("#sobre-texto").innerHTML = parrafos.map((p) => `<p>${esc(p)}</p>`).join("");
  } else {
    $("#sobre-texto").remove();
  }

  const datos = Array.isArray(sobre.datos) ? sobre.datos.filter((d) => hay(d.etiqueta) && hay(d.valor)) : [];
  if (datos.length) {
    $("#sobre-datos").innerHTML = datos
      .map((d) => `<div><dt>${esc(d.etiqueta)}</dt><dd>${esc(d.valor)}</dd></div>`)
      .join("");
  } else {
    $("#sobre-datos").remove();
  }

  if (!parrafos.length && !datos.length) $("#sobre-mi").remove();

  /* ------------------------------------------------------------------ */
  /* Servicios                                                          */
  /* ------------------------------------------------------------------ */
  const servicios = Array.isArray(D.servicios) ? D.servicios : [];
  if (servicios.length) {
    $("#servicios-grid").innerHTML = servicios.map((s, i) => `
      <article class="servicio reveal" data-retraso="${(i % 4) * 70}">
        <span class="servicio__num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <div class="servicio__icono">${icono(s.icono || "brillos")}</div>
        <h3>${esc(s.titulo)}</h3>
        <p>${esc(s.descripcion)}</p>
      </article>`).join("");
  } else {
    $("#servicios").remove();
  }

  /* ------------------------------------------------------------------ */
  /* Proyectos                                                          */
  /* ------------------------------------------------------------------ */
  const proyectos = Array.isArray(D.proyectos) ? D.proyectos : [];
  const esEnlace = (url) => hay(url) && url !== "#";

  if (proyectos.length) {
    $("#proyectos-grid").innerHTML = proyectos.map((p, i) => {
      const enlaces = p.enlaces || {};
      const sigla = p.sigla || (p.titulo || "?").split(/\s+/).map((w) => w.charAt(0)).join("").slice(0, 2).toUpperCase();
      const portadaContenido = hay(p.imagen)
        ? `<img src="${esc(p.imagen)}" alt="Captura de ${esc(p.titulo)}" loading="lazy">`
        : `<span class="proyecto__sigla" aria-hidden="true">${esc(sigla)}</span>`;
      const flecha = `<span class="proyecto__flecha" aria-hidden="true">${icono("flecha-arriba-derecha")}</span>`;
      const estiloPortada = hay(p.portada) ? ` style="--portada:${esc(p.portada)}"` : "";

      const portada = esEnlace(enlaces.demo)
        ? `<a class="proyecto__portada" href="${esc(enlaces.demo)}" target="_blank" rel="noopener noreferrer"${estiloPortada} aria-label="Abrir demo de ${esc(p.titulo)}">${portadaContenido}${flecha}</a>`
        : `<div class="proyecto__portada"${estiloPortada}>${portadaContenido}</div>`;

      const filaEnlaces = [
        esEnlace(enlaces.demo)
          ? `<a class="proyecto__enlace" href="${esc(enlaces.demo)}" target="_blank" rel="noopener noreferrer">${icono("externo")} Ver demo</a>`
          : "",
        esEnlace(enlaces.repo)
          ? `<a class="proyecto__enlace" href="${esc(enlaces.repo)}" target="_blank" rel="noopener noreferrer">${icono("github")} Código</a>`
          : ""
      ].filter(Boolean).join("");

      const tags = Array.isArray(p.tags) && p.tags.length
        ? `<div class="proyecto__tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`
        : "";

      return `
        <article class="proyecto reveal ${p.destacado ? "proyecto--destacado" : ""}" data-retraso="${(i % 2) * 80}">
          ${portada}
          <div class="proyecto__cuerpo">
            <div class="proyecto__meta">
              <span class="proyecto__categoria">${esc(p.categoria || "")}</span>
              <span aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 class="proyecto__titulo">${esc(p.titulo)}</h3>
            <p class="proyecto__desc">${esc(p.descripcion)}</p>
            ${tags}
            ${filaEnlaces ? `<div class="proyecto__enlaces">${filaEnlaces}</div>` : ""}
          </div>
        </article>`;
    }).join("");

    // Si queda una tarjeta sola en la última fila, la hacemos ancha para equilibrar.
    const tarjetas = $$(".proyecto", $("#proyectos-grid"));
    const normales = tarjetas.filter((t) => !t.classList.contains("proyecto--destacado"));
    if (normales.length % 2 === 1) {
      normales[normales.length - 1].classList.add("proyecto--destacado");
    }
  } else {
    $("#proyectos").remove();
  }

  /* ------------------------------------------------------------------ */
  /* Experiencia                                                        */
  /* ------------------------------------------------------------------ */
  const experiencia = Array.isArray(D.experiencia) ? D.experiencia : [];
  if (experiencia.length) {
    $("#experiencia-lista").innerHTML = experiencia.map((e) => {
      const logros = Array.isArray(e.logros) && e.logros.length
        ? `<ul class="puesto__logros">${e.logros.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>`
        : "";
      const lugar = hay(e.ubicacion) ? `<span class="puesto__lugar">${esc(e.ubicacion)}</span>` : "";
      return `
        <article class="puesto reveal">
          <p class="puesto__periodo">${esc(e.periodo || "")}</p>
          <div class="puesto__cuerpo">
            <div class="puesto__cabecera">
              <h3 class="puesto__puesto">${esc(e.puesto)}</h3>
              ${hay(e.empresa) ? `<span class="puesto__empresa">${esc(e.empresa)}</span>` : ""}
              ${lugar}
            </div>
            ${hay(e.descripcion) ? `<p class="puesto__desc">${esc(e.descripcion)}</p>` : ""}
            ${logros}
          </div>
        </article>`;
    }).join("");
  } else {
    $("#experiencia").remove();
  }

  /* ------------------------------------------------------------------ */
  /* Habilidades                                                        */
  /* ------------------------------------------------------------------ */
  const grupos = Array.isArray(D.habilidades) ? D.habilidades : [];
  const iconoGrupo = (nombre) => {
    const n = (nombre || "").toLowerCase();
    if (/front|dise|ui|ux/.test(n)) return "codigo";
    if (/back|datos|data|servidor/.test(n)) return "terminal";
    if (/herramient|tool|devops|sistema/.test(n)) return "cpu";
    return "capas";
  };

  if (grupos.length) {
    $("#habilidades-grid").innerHTML = grupos.map((g, gi) => {
      const items = (Array.isArray(g.items) ? g.items : []).map((h, i) => {
        const tieneNivel = Number.isFinite(Number(h.nivel));
        const nivel = Math.max(0, Math.min(100, Number(h.nivel)));
        return `
          <li class="habilidad">
            <div class="habilidad__fila">
              <span>${esc(h.nombre)}</span>
              ${tieneNivel ? `<span class="habilidad__pct">${nivel}%</span>` : ""}
            </div>
            ${tieneNivel ? `<div class="habilidad__barra"><i style="--n:${nivel}%;--d:${i * 80}ms"></i></div>` : ""}
          </li>`;
      }).join("");

      return `
        <article class="tarjeta-hab reveal" data-retraso="${gi * 80}">
          <h3 class="tarjeta-hab__titulo">${icono(iconoGrupo(g.grupo))} ${esc(g.grupo)}</h3>
          <ul>${items}</ul>
        </article>`;
    }).join("");
  } else {
    $("#habilidades").remove();
  }

  /* ------------------------------------------------------------------ */
  /* Formación                                                          */
  /* ------------------------------------------------------------------ */
  const educacion = Array.isArray(D.educacion) ? D.educacion : [];
  const certificaciones = Array.isArray(D.certificaciones) ? D.certificaciones : [];

  if (educacion.length) {
    $("#educacion-lista").innerHTML = educacion.map((e, i) => `
      <article class="educacion__item reveal" data-retraso="${i * 70}">
        ${hay(e.periodo) ? `<p class="educacion__periodo">${esc(e.periodo)}</p>` : ""}
        <h4 class="educacion__titulo">${esc(e.titulo)}</h4>
        ${hay(e.institucion) ? `<p class="educacion__lugar">${esc(e.institucion)}</p>` : ""}
        ${hay(e.descripcion) ? `<p class="educacion__desc">${esc(e.descripcion)}</p>` : ""}
      </article>`).join("");
  } else {
    $("#educacion-lista").previousElementSibling.remove();
    $("#educacion-lista").remove();
  }

  if (certificaciones.length) {
    $("#certificaciones-lista").innerHTML = certificaciones.map((c) => {
      const contenido = `
        <span class="certificacion__info">
          <span class="certificacion__titulo">${esc(c.titulo)}</span>
          <span class="certificacion__emisor">${esc(c.emisor || "")}</span>
        </span>
        <span class="certificacion__lado">
          <span class="certificacion__anio">${esc(c.anio || "")}</span>
          ${hay(c.url) ? icono("externo") : ""}
        </span>`;
      return esEnlace(c.url)
        ? `<a class="certificacion" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${contenido}</a>`
        : `<div class="certificacion">${contenido}</div>`;
    }).join("");
  } else {
    $("#certificaciones-lista").previousElementSibling.remove();
    $("#certificaciones-lista").remove();
  }

  if (!educacion.length && !certificaciones.length) $("#formacion").remove();

  /* ------------------------------------------------------------------ */
  /* Testimonios                                                        */
  /* ------------------------------------------------------------------ */
  const testimonios = Array.isArray(D.testimonios) ? D.testimonios.filter((t) => hay(t.texto)) : [];
  if (testimonios.length) {
    $("#testimonios").hidden = false;
    $("#testimonios-grid").innerHTML = testimonios.map((t) => {
      const iniciales = (t.autor || "?")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w.charAt(0).toUpperCase())
        .join("");
      return `
        <article class="testimonio reveal">
          <span class="testimonio__comilla" aria-hidden="true">${icono("comilla")}</span>
          <p class="testimonio__texto">${esc(t.texto)}</p>
          <div class="testimonio__autor">
            <span class="testimonio__avatar" aria-hidden="true">${esc(iniciales)}</span>
            <div>
              <p class="testimonio__nombre">${esc(t.autor || "")}</p>
              <p class="testimonio__cargo">${esc(t.cargo || "")}</p>
            </div>
          </div>
        </article>`;
    }).join("");
  }

  /* ------------------------------------------------------------------ */
  /* Contacto                                                           */
  /* ------------------------------------------------------------------ */
  const contacto = D.contacto || {};
  if (hay(contacto.titulo)) $("#contacto-titulo").textContent = contacto.titulo;
  if (hay(contacto.texto)) $("#contacto-texto").textContent = contacto.texto;

  const enlaceEmail = $("#contacto-email");
  enlaceEmail.href = `mailto:${email}`;
  enlaceEmail.querySelector("span").textContent = email;

  if (hay(perfil.telefono)) {
    const tel = document.createElement("a");
    tel.className = "contacto__email contacto__telefono";
    tel.href = `tel:${perfil.telefono.replace(/\s+/g, "")}`;
    tel.innerHTML = `${icono("telefono")}<span>${esc(perfil.telefono)}</span>`;
    $(".contacto__correo").insertAdjacentElement("afterend", tel);
  }

  $("#formulario-nota").textContent = contacto.nota || "";

  const formulario = $("#contacto-form");
  const campoNombre = $("#campo-nombre");
  const campoEmail = $("#campo-email");
  const campoMensaje = $("#campo-mensaje");
  const botonEnviar = formulario.querySelector("button[type=submit]");

  const marcar = (campo, valido) => campo.classList.toggle("invalido", !valido);
  const emailValido = (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor);

  [campoNombre, campoEmail, campoMensaje].forEach((campo) => {
    campo.addEventListener("input", () => campo.classList.remove("invalido"));
  });

  async function copiarTexto(texto) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(texto);
    }
    return new Promise((resolve, reject) => {
      const area = document.createElement("textarea");
      area.value = texto;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy") ? resolve() : reject(new Error("No se pudo copiar"));
      } catch (e) {
        reject(e);
      } finally {
        document.body.removeChild(area);
      }
    });
  }

  $("#boton-copiar").addEventListener("click", async () => {
    try {
      await copiarTexto(email);
      toast("Correo copiado al portapapeles");
    } catch (e) {
      aviso({ icon: "info", title: "Copia mi correo", html: `<strong>${esc(email)}</strong>`, confirmButtonText: "Cerrar" });
    }
  });

  formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const nombre = campoNombre.value.trim();
    const correo = campoEmail.value.trim();
    const mensaje = campoMensaje.value.trim();

    marcar(campoNombre, nombre.length > 1);
    marcar(campoEmail, emailValido(correo));
    marcar(campoMensaje, mensaje.length > 5);

    if (nombre.length < 2 || !emailValido(correo) || mensaje.length <= 5) {
      aviso({
        icon: "warning",
        title: "Revisa los campos",
        text: "Necesito tu nombre, un correo válido y un mensaje de al menos unas palabras.",
        confirmButtonText: "Revisar"
      });
      return;
    }

    const endpoint = contacto.endpoint;

    if (hay(endpoint)) {
      botonEnviar.disabled = true;
      aviso({
        title: "Enviando mensaje…",
        text: "Un momento, por favor.",
        allowOutsideClick: false,
        showConfirmButton: false,
        didOpen: () => window.Swal.showLoading()
      });

      try {
        const respuesta = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ nombre, email: correo, mensaje })
        });

        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);

        formulario.reset();
        aviso({
          icon: "success",
          title: "¡Mensaje enviado!",
          text: "Gracias por escribirme. Te responderé lo antes posible.",
          confirmButtonText: "Perfecto"
        });
      } catch (error) {
        aviso({
          icon: "error",
          title: "No se pudo enviar",
          html: `Algo falló en el camino. Escríbeme directamente a <a href="mailto:${esc(email)}">${esc(email)}</a>.`,
          confirmButtonText: "Cerrar"
        });
      } finally {
        botonEnviar.disabled = false;
      }
      return;
    }

    // Sin servicio de formularios: se abre el correo del visitante.
    const asunto = `Contacto desde el portafolio — ${nombre}`;
    const cuerpo = `Nombre: ${nombre}\nCorreo: ${correo}\n\n${mensaje}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

    aviso({
      icon: "success",
      title: "Mensaje listo",
      html: `Abrí tu aplicación de correo con el mensaje preparado. Si no ocurrió, escríbeme a <a href="mailto:${esc(email)}">${esc(email)}</a>.`,
      confirmButtonText: "Entendido"
    });
  });

  /* ------------------------------------------------------------------ */
  /* Aparición al hacer scroll                                          */
  /* ------------------------------------------------------------------ */
  const reduceMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMovimiento || !("IntersectionObserver" in window)) {
    $$(".reveal").forEach((el) => el.classList.add("visible"));
  } else {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const el = entrada.target;
        const retraso = Number(el.dataset.retraso || 0);
        if (retraso) {
          el.style.transitionDelay = `${retraso}ms`;
          window.setTimeout(() => { el.style.transitionDelay = ""; }, retraso + 900);
        }
        el.classList.add("visible");
        observador.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    $$(".reveal").forEach((el) => observador.observe(el));
  }

  /* ------------------------------------------------------------------ */
  /* Enlace activo en la navegación                                     */
  /* ------------------------------------------------------------------ */
  if ("IntersectionObserver" in window) {
    const enlaces = $$("#nav-menu a");
    const secciones = enlaces
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const observadorNav = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const activo = enlaces.find((a) => a.getAttribute("href") === `#${entrada.target.id}`);
        enlaces.forEach((a) => a.classList.toggle("activo", a === activo));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    secciones.forEach((s) => observadorNav.observe(s));
  }
})();
