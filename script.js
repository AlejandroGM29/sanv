/*********************************************************
 * 1) TEXTOS CON RETRASOS
 *********************************************************/
var audio = document.getElementById("video");
audio.onplay = function () {
  // initAudioContext(); // si quieres animar con volumen
  updateStage();
};

async function updateStage() {

  await mostrarMensajeConDuracion(
    "Me encantas mujer.",
    9000
  );

  await mostrarMensajeConDuracion(
    "Se que apenas nos estamos conociendo, que es muy poco lo que hemos hablado.",
    15000
  );

  await mostrarMensajeConDuracion(
    "Pero de verdad tengo la sensación de que la vida te puso en mi camino por algo.",
    17000
  );

  await mostrarMensajeConDuracion(
    "En este ultimo tiempo han pasado cosas que me hicieron sentir triste, cansado, sin ganas de seguir con nada.",
    19000
  );

  await mostrarMensajeConDuracion(
    "Pero las pocas veces que hemos hablado, que hemos compartido ratitos aunque sea en la madrugada, todo ese mal sentir se ha ido.",
    21000
  );

  await mostrarMensajeConDuracion(
    "No se que tienes, pero disfruto muchísimo tu compañía.",
    15000
  );

  await mostrarMensajeConDuracion(
    "Se que por tu escuela y tus horarios a veces somos algo distantes.",
    15000
  );

  await mostrarMensajeConDuracion(
    "Pero eso no quita que cada momento libre que tengamos quiera hablar contigo.",
    17000
  );

  await mostrarMensajeConDuracion(
    "Me gusta mucho lo que he conocido de ti: tus dibujos, lo que subes, tu humor torcido y hasta que seas la de los fetiches raros.",
    21000
  );

  await mostrarMensajeConDuracion(
    "Solo espero que hayas tenido un lindo San Valentin, y que a partir de ahora todo sea un poquito mas bonito para ti.",
    20000
  );

}


function mostrarMensajeConDuracion(mensaje, duracion) {
  return new Promise((resolve) => {
    escribirMensaje(mensaje);
    setTimeout(function () {
      $("#texto").fadeOut("slow", function () {
        $(this).text("").show();
        resolve();
      });
    }, duracion);
  });
}

function escribirMensaje(mensaje) {
  $("#texto").text("");
  var i = 0;
  var intervalo = setInterval(function () {
    $("#texto").append(mensaje.charAt(i));
    i++;
    if (i >= mensaje.length) {
      clearInterval(intervalo);
    }
  }, 60);
}

/*********************************************************
 * 2) FLORES (6 pétalos + centro)
 *********************************************************/
const flowerField = document.getElementById("flower-field");

const petalColors = [
  "#FFC0CB",
  "#FFA07A",
  "#FFB6C1",
  "#FF69B4",
  "#FFD700",
  "#F0E68C",
  "#E6E6FA",
  "#DDA0DD",
];

function createFlowers() {
  const numFlowers = 18;
  const fieldWidth = flowerField.clientWidth;
  const fieldHeight = flowerField.clientHeight;

  for (let i = 0; i < numFlowers; i++) {
    const flower = document.createElement("div");
    flower.classList.add("flower");

    // Posición aleatoria en el campo
    const margin = 20;
    const randomX = margin + Math.random() * (fieldWidth - margin * 2);
    // Permitimos todo el alto (0 a 1) con un factor, pero quizá prefieras limitarlas solo a la mitad inferior
    const randomY = Math.random() * (fieldHeight * 0.7);
    flower.style.left = randomX + "px";
    flower.style.bottom = randomY + "px";

    // Tamaño aleatorio
    const randomScale = 0.8 + Math.random() * 0.5;
    flower.style.setProperty("--flower-size", 40 * randomScale + "px");

    // Color pétalos
    const color = petalColors[Math.floor(Math.random() * petalColors.length)];
    flower.style.setProperty("--petal-color", color);

    // Duración y amplitud mecido
    const swayDuration = (2 + Math.random() * 3).toFixed(1) + "s";
    const swayAmplitude = (2 + Math.random() * 6).toFixed(1) + "deg";
    flower.style.setProperty("--sway-duration", swayDuration);
    flower.style.setProperty("--random-sway", swayAmplitude);

    // Tallo
    const stem = document.createElement("div");
    stem.classList.add("stem");
    flower.appendChild(stem);

    // 6 pétalos
    for (let j = 0; j < 6; j++) {
      const petal = document.createElement("div");
      petal.classList.add("petal");
      flower.appendChild(petal);
    }
    // Centro
    const center = document.createElement("div");
    center.classList.add("center");
    flower.appendChild(center);

    flowerField.appendChild(flower);
  }
}
createFlowers();

/*********************************************************
 * 3) NUBES con desfase inicial
 *********************************************************/
const cloudsContainer = document.getElementById("clouds-container");

function createClouds() {
  const numClouds = 15;
  const containerWidth = cloudsContainer.clientWidth;
  const containerHeight = cloudsContainer.clientHeight;

  for (let i = 0; i < numClouds; i++) {
    const cloud = document.createElement("div");
    cloud.classList.add("cloud");

    // Posición vertical aleatoria
    const randomY = 10 + Math.random() * 70;
    cloud.style.top = randomY + "%";

    // Duración de movimiento (más tiempo => nube más lenta)
    const moveDuration = 25 + Math.random() * 20;
    cloud.style.animationDuration = moveDuration + "s";

    // DESFASE: empezamos la nube algo a la derecha, de modo que aparezca ya “visible”
    // Ejemplo: un valor entre 0 y 50vw negativo
    const startX = -Math.random() * 50 + "vw"; // -0vw a -50vw
    cloud.style.setProperty("--startX", startX);
    // Así, en el keyframe 0%, la nube está en X negativo, pero a veces será -10vw, a veces -40vw, etc.

    // Más partes => nube con más volumen
    const partsCount = 5 + Math.floor(Math.random() * 3);
    for (let j = 0; j < partsCount; j++) {
      const cloudPart = document.createElement("div");
      cloudPart.classList.add("cloud-part");
      const size = 40 + Math.random() * 50;
      cloudPart.style.width = size + "px";
      cloudPart.style.height = size + "px";
      cloud.appendChild(cloudPart);
    }

    cloudsContainer.appendChild(cloud);
  }
}
createClouds();

/*********************************************************
 * 4) DECORACIONES ESTÁTICAS (setas, rocas, arbustos)
   Aparecen en diferentes alturas, no solo en bottom=0
 *********************************************************/
function createDecorations() {
  const numDecor = 10;
  const fieldWidth = flowerField.clientWidth;
  const fieldHeight = flowerField.clientHeight;

  for (let i = 0; i < numDecor; i++) {
    const types = ["mushroom", "rock", "bush"];
    const randomType = types[Math.floor(Math.random() * types.length)];

    const decor = document.createElement("div");
    decor.classList.add("decoration");

    // Posición horizontal aleatoria
    const randomX = Math.random() * fieldWidth;
    decor.style.left = randomX + "px";

    // AHORA asignamos también la posición vertical
    // El 0 = fondo del campo, fieldHeight = parte superior del campo
    // Si quieres que algunos aparezcan arriba del todo, use 0 a fieldHeight
    // o limita un rango si no quieres que queden superpuestos a las flores
    const randomY = Math.random() * (fieldHeight * 0.8);
    // "bottom" se puede asignar directamente
    decor.style.bottom = randomY + "px";

    // Crear la forma concreta (seta/roca/arbusto)
    if (randomType === "mushroom") {
      const cap = document.createElement("div");
      cap.classList.add("mushroom-cap");
      const stem = document.createElement("div");
      stem.classList.add("mushroom-stem");
      decor.appendChild(cap);
      decor.appendChild(stem);
    } else if (randomType === "rock") {
      decor.classList.add("rock");
    } else if (randomType === "bush") {
      decor.classList.add("bush");
    }

    flowerField.appendChild(decor);
  }
}
createDecorations();

/*********************************************************
 * 5) (Opcional) Análisis de audio
 *********************************************************/
let audioContext, analyser, dataArray;

function initAudioContext() {
  if (audioContext) return;
  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  analyser = audioContext.createAnalyser();

  const source = audioContext.createMediaElementSource(audio);
  source.connect(analyser);
  analyser.connect(audioContext.destination);

  analyser.fftSize = 256;
  const bufferLength = analyser.frequencyBinCount;
  dataArray = new Uint8Array(bufferLength);

  animateFlowersWithSound();
}

function animateFlowersWithSound() {
  requestAnimationFrame(animateFlowersWithSound);
  analyser.getByteFrequencyData(dataArray);

  let sum = 0;
  for (let i = 0; i < dataArray.length; i++) {
    sum += dataArray[i];
  }
  let avg = sum / dataArray.length;

  // Rotación extra según volumen
  let rotationExtra = (avg / 255) * 3;
  document.documentElement.style.setProperty(
    "--extra-wind",
    rotationExtra + "deg"
  );
}
