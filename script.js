/* =========================================================
   LISTA DE DESTINOS  <-- AQUÍ CAMBIAS TUS 8 IMÁGENES Y MENSAJES
   Cada objeto es un destino. Los campos se usan así:
   - imagen:  ruta de la foto (se usa de fondo grande y en la tarjeta)
   - color:   color de respaldo por si la imagen aún no existe
   - lugar:   texto pequeño sobre el título
   - titulo:  título grande
   - tarjeta: nombre corto que aparece en la tarjeta
   - texto:   párrafo descriptivo
   ========================================================= */
const destinos = [
  {
    imagen: "images/img1.jpg",
    color: "#3b4a5a",
    lugar: "por cada momento que paso a tu lado",
    titulo: "te amo mi chiquita hermosa",
    tarjeta: "Te amo",
    texto:
      "Gracias por ser mi lugar favorito en el mundo. Contigo cada día se siente como un viaje que no quiero que termine.",
  },
  {
    imagen: "images/img2.jpg",
    color: "#7a4a2a",
    lugar: "28 · 04 · 2026",
    titulo: "Nuestro primer encuentro",
    tarjeta: "Primer encuentro",
    texto:
      "Ese día no sabía que mi vida estaba a punto de cambiar. Te vi y, sin darme cuenta, empezó la mejor historia que he vivido.",
  },
  {
    imagen: "images/img3.jpg",
    color: "#5a4a6a",
    lugar: "El instante en que el tiempo se detuvo",
    titulo: "Nuestro primer beso",
    tarjeta: "Primer beso",
    texto:
      "Todo se quedó en silencio y solo existíamos tú y yo. Si pudiera volver a un solo instante, sería a ese.",
  },
  {
    imagen: "images/img4.jpg",
    color: "#2a5a7a",
    lugar: "Hoy, mañana y siempre",
    titulo: "Nuestras promesas",
    tarjeta: "Promesas",
    texto:
      "Prometimos elegirnos el uno al otro cada día, y yo te elegiría mil veces más, en todas las vidas.",
  },
  {
    imagen: "images/img5.jpg",
    color: "#6a3a3a",
    lugar: "Mi lugar seguro",
    titulo: "Tu apoyo",
    tarjeta: "Tu apoyo",
    texto:
      "Cuando todo pesa, tu mano siempre está ahí. Contigo aprendí que no tengo que cargar solo con nada.",
  },
  {
    imagen: "images/img6.jpg",
    color: "#2a6a5a",
    lugar: "En los días buenos y en los difíciles",
    titulo: "Siempre aquí para mí",
    tarjeta: "Siempre ahí",
    texto:
      "Nunca me has soltado. Saber que estás ahí, pase lo que pase, es uno de los regalos más grandes de mi vida.",
  },
  {
    imagen: "images/img7.jpg",
    color: "#6a5a2a",
    lugar: "Solo tú sabes hacerlo",
    titulo: "Tu amor sincero",
    tarjeta: "Tu sinceridad",
    texto:
      "Tu amor es transparente y verdadero, como tú. Me das una ternura y una sinceridad que no he encontrado en nadie más.",
  },
  {
    imagen: "images/img8.jpg",
    color: "#3a3a6a",
    lugar: "Para ti, mi chiquita",
    titulo: "Me amas como nadie",
    tarjeta: "Como nadie",
    texto:
      "Gracias por intentar comprenderme incluso cuando ni yo me entiendo. Nadie me había amado como tú, y yo quiero amarte así toda la vida.",
  },
];

/* ====== REFERENCIAS A ELEMENTOS DEL HTML (se buscan por el id definido en index.html) ====== */
const fondo = document.getElementById("fondo"); // div del fondo grande
const lugar = document.getElementById("lugar"); // subtítulo
const titulo = document.getElementById("titulo"); // h1
const descripcion = document.getElementById("descripcion"); // párrafo
const carrusel = document.getElementById("carrusel"); // contenedor de tarjetas
const relleno = document.getElementById("relleno"); // barra amarilla de progreso
const contador = document.getElementById("contador"); // número grande
const btnSiguiente = document.getElementById("siguiente"); // flecha derecha
const btnAnterior = document.getElementById("anterior"); // flecha izquierda
const musica = document.getElementById("musica"); // etiqueta <audio>
const btnSonido = document.getElementById("sonido"); // botón de volumen
const hero = document.getElementById("hero"); // zona donde se detecta el deslizamiento
const btnMenu = document.getElementById("abrirMenu"); // botón hamburguesa
const panel = document.getElementById("panel"); // menú de pantalla completa

/* ====== ESTADO: qué destino está activo (0 = el primero) ====== */
let activo = 0;

/* Crea el valor CSS del fondo: la imagen y, debajo, un color de respaldo */
function fondoCss(d) {
  return `url("${d.imagen}"), linear-gradient(135deg, ${d.color}, #000)`;
}

/* ====== FUNCIÓN PRINCIPAL: muestra el destino número i ====== */
function mostrar(i) {
  const total = destinos.length;
  activo = (i + total) % total; // el % hace que después del último vuelva al primero (y viceversa)
  const d = destinos[activo]; // destino actual

  fondo.classList.add("cambiando"); // inicia el desvanecimiento del fondo (clase definida en el CSS)
  setTimeout(() => {
    // espera 300 ms a que se desvanezca
    fondo.style.backgroundImage = fondoCss(d); // cambia la imagen de fondo
    fondo.classList.remove("cambiando"); // vuelve a aparecer
  }, 500);

  lugar.textContent = d.lugar; // actualiza subtítulo
  titulo.textContent = d.titulo; // actualiza título
  descripcion.textContent = d.texto; // actualiza descripción

  contador.textContent = activo + 1; // muestra 1..8
  relleno.style.width = ((activo + 1) / total) * 100 + "%"; // la barra se llena proporcionalmente

  dibujarTarjetas(); // reconstruye las tarjetas de la derecha
}

/* ====== TARJETAS: muestra los destinos que siguen al activo, en orden ====== */
function dibujarTarjetas() {
  carrusel.innerHTML = ""; // vacía el carrusel
  carrusel.scrollLeft = 0; // vuelve al inicio de la fila
  for (let k = 1; k < destinos.length; k++) {
    // k=1.. : todos menos el activo
    const idx = (activo + k) % destinos.length; // índice real en la lista (circular)
    const d = destinos[idx];
    const t = document.createElement("article"); // crea la tarjeta
    t.className = "tarjeta"; // clase del CSS
    t.style.backgroundImage = fondoCss(d); // foto de la tarjeta
    t.innerHTML = `<div class="info"><i></i><small>${d.lugar}</small><b>${d.tarjeta}</b></div>`; // texto interno
    t.addEventListener("click", () => mostrar(idx)); // al hacer clic, ese destino pasa a ser el activo
    carrusel.appendChild(t); // la agrega al HTML
  }
}

/* ====== FLECHAS Y TECLADO ====== */
btnSiguiente.addEventListener("click", () => mostrar(activo + 1)); // avanza
btnAnterior.addEventListener("click", () => mostrar(activo - 1)); // retrocede
document.addEventListener("keydown", (e) => {
  // teclas ← →
  if (e.key === "ArrowRight") mostrar(activo + 1);
  if (e.key === "ArrowLeft") mostrar(activo - 1);
});

/* ====== CAMBIO AUTOMÁTICO cada 7 segundos (borra esta línea si no lo quieres) ====== */
setInterval(() => mostrar(activo + 1), 7000);

/* =========================================================
   MÚSICA DE FONDO
   Los navegadores bloquean el audio con sonido hasta que la persona
   interactúa con la página. Por eso: 1) se intenta reproducir al cargar
   y 2) si el navegador lo bloquea, arranca en el primer clic/tecla/toque.
   ========================================================= */
musica.volume = 0.5; // volumen de 0 a 1

function iniciarMusica(e) {
  if (e && e.target.closest && e.target.closest("#sonido")) return; // si tocó el botón de volumen, lo maneja ese botón (evita que suene y se pause al instante)
  musica
    .play()
    .then(() => {
      // si se reproduce con éxito...
      ["click", "keydown", "touchend"].forEach((ev) =>
        document.removeEventListener(ev, iniciarMusica),
      ); // ...ya no necesitamos escuchar interacciones
      btnSonido.classList.remove("silenciado");
    })
    .catch(() => {
      // si el navegador lo bloqueó...
      btnSonido.classList.add("silenciado"); // ...muestra el botón como apagado y espera un gesto
    });
}

iniciarMusica(); // intento automático al cargar
["click", "keydown", "touchend"].forEach((ev) =>
  document.addEventListener(ev, iniciarMusica),
); // plan B: primer gesto de la persona

/* Botón de volumen: alterna entre pausar y reproducir */
btnSonido.addEventListener("click", (e) => {
  e.stopPropagation(); // evita que este clic dispare también iniciarMusica
  if (musica.paused) {
    musica.play();
    btnSonido.classList.remove("silenciado");
  } else {
    musica.pause();
    btnSonido.classList.add("silenciado");
  }
});

/* ====== DESLIZAR CON EL DEDO: izquierda = siguiente, derecha = anterior ====== */
let inicioX = 0,
  inicioY = 0; // posición donde empezó el toque
hero.addEventListener(
  "touchstart",
  (e) => {
    inicioX = e.touches[0].clientX; // guarda X inicial
    inicioY = e.touches[0].clientY; // guarda Y inicial
  },
  { passive: true },
);
hero.addEventListener(
  "touchend",
  (e) => {
    if (e.target.closest(".carrusel")) return; // si deslizó las tarjetas, no cambia de destino
    const dx = e.changedTouches[0].clientX - inicioX; // distancia horizontal
    const dy = e.changedTouches[0].clientY - inicioY; // distancia vertical
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      // gesto horizontal claro (más de 50px)
      mostrar(dx < 0 ? activo + 1 : activo - 1);
    }
  },
  { passive: true },
);

/* ====== MENÚ HAMBURGUESA: abre y cierra el panel ====== */
function alternarMenu(abrir) {
  panel.classList.toggle("abierto", abrir); // muestra u oculta (clase del CSS)
  btnMenu.setAttribute("aria-expanded", abrir); // informa a lectores de pantalla
}
btnMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  alternarMenu(!panel.classList.contains("abierto")); // alterna
});
panel.addEventListener("click", () => alternarMenu(false)); // tocar cualquier enlace o el fondo cierra el menú

/* ====== ARRANQUE: muestra el primer destino al cargar la página ====== */
mostrar(0);
