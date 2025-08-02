
const jugadores = document.querySelectorAll(".jugador");
const campo = document.getElementById("campo");

jugadores.forEach(jugador => {
  let offsetX, offsetY;

  const mover = (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const campoRect = campo.getBoundingClientRect();

    let x = touch.clientX - offsetX;
    let y = touch.clientY - offsetY;

    const mitadW = jugador.offsetWidth / 2;
    const mitadH = jugador.offsetHeight / 2;

    const minX = campoRect.left + mitadW;
    const maxX = campoRect.right - mitadW - 2;  // evitar cruzar banda
    const minY = campoRect.top + mitadH;
    const maxY = campoRect.bottom - mitadH;

    x = Math.max(minX, Math.min(x, maxX));
    y = Math.max(minY, Math.min(y, maxY));

    jugador.style.left = (x - campoRect.left) + "px";
    jugador.style.top = (y - campoRect.top) + "px";
  };

  jugador.addEventListener("touchstart", (e) => {
    const touch = e.touches[0];
    const rect = jugador.getBoundingClientRect();
    offsetX = touch.clientX - rect.left;
    offsetY = touch.clientY - rect.top;
    document.body.addEventListener("touchmove", mover, { passive: false });
  });

  jugador.addEventListener("touchend", () => {
    document.body.removeEventListener("touchmove", mover);
  });
});

function crearInputs() {
  const idsRojos = ["r1", "r2", "r3", "r4", "r5"];
  const idsAzules = ["a1", "a2", "a3", "a4", "a5"];
  const columnaR = document.getElementById("columna-rojos");
  const columnaA = document.getElementById("columna-azules");

  idsRojos.forEach(id => {
    const jugador = document.getElementById(id);
    const fila = document.createElement("div");
    fila.className = "fila";

    const nombreInput = document.createElement("input");
    const notaInput = document.createElement("input");

    nombreInput.placeholder = "Nombre";
    notaInput.placeholder = "Nota";
    nombreInput.type = "text";
    notaInput.type = "number";

    notaInput.step = "0.1";
    notaInput.min = "0"; notaInput.max = "10";

    nombreInput.addEventListener("input", () => {
      jugador.querySelector(".nombre").innerText = nombreInput.value;
    });
    notaInput.addEventListener("input", () => {
      jugador.querySelector(".nota").innerText = notaInput.value;
    });

    fila.appendChild(nombreInput);
    fila.appendChild(notaInput);
    columnaR.appendChild(fila);
  });

  idsAzules.forEach(id => {
    const jugador = document.getElementById(id);
    const fila = document.createElement("div");
    fila.className = "fila";

    const nombreInput = document.createElement("input");
    const notaInput = document.createElement("input");

    nombreInput.placeholder = "Nombre";
    notaInput.placeholder = "Nota";
    nombreInput.type = "text";
    notaInput.type = "number";

    notaInput.step = "0.1";
    notaInput.min = "0"; notaInput.max = "10";

    nombreInput.addEventListener("input", () => {
      jugador.querySelector(".nombre").innerText = nombreInput.value;
    });
    notaInput.addEventListener("input", () => {
      jugador.querySelector(".nota").innerText = notaInput.value;
    });

    fila.appendChild(nombreInput);
    fila.appendChild(notaInput);
    columnaA.appendChild(fila);
  });
}
crearInputs();
