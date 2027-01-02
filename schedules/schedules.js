function initSchedules(){
  const searchData = JSON.parse(
    sessionStorage.getItem("terSearch")
  );

  if (!searchData) {
    window.location.href = "../index.html";
    return;
  } 

  const scheduleList = document.getElementById("scheduleList");

  if (!scheduleList) {
    console.error("No se encontró el elemento scheduleList.");
    return;
  }

  // Horarios de las 30 corridas
  const corridas = [
    ["05:02 AM", "05:17 AM", "05:32 AM", "05:47 AM"],
    ["05:32 AM", "05:47 AM", "06:02 AM", "06:17 AM"],
    ["06:02 AM", "06:17 AM", "06:32 AM", "06:47 AM"],
    ["06:32 AM", "06:47 AM", "07:02 AM", "07:17 AM"],
    ["07:02 AM", "07:17 AM", "07:32 AM", "07:47 AM"],
    ["07:32 AM", "07:47 AM", "08:02 AM", "08:17 AM"],
    ["08:02 AM", "08:17 AM", "08:32 AM", "08:47 AM"],
    ["08:32 AM", "08:47 AM", "09:02 AM", "09:17 AM"],
    ["09:02 AM", "09:17 AM", "09:32 AM", "09:47 AM"],
    ["09:32 AM", "09:47 AM", "10:02 AM", "10:17 AM"],
    ["10:02 AM", "10:17 AM", "10:32 AM", "10:47 AM"],
    ["10:30 AM", "10:47 AM", "11:02 AM", "11:17 AM"],
    ["11:02 AM", "11:17 AM", "11:32 AM", "11:47 AM"],
    ["11:30 AM", "11:47 AM", "12:02 PM", "12:17 PM"],
    ["12:02 PM", "12:17 PM", "12:32 PM", "12:47 PM"],
    ["12:30 PM", "12:47 PM", "01:02 PM", "01:17 PM"],
    ["01:02 PM", "01:17 PM", "01:32 PM", "01:47 PM"],
    ["01:30 PM", "01:47 PM", "02:02 PM", "02:17 PM"],
    ["02:02 PM", "02:17 PM", "02:32 PM", "02:47 PM"],
    ["02:30 PM", "02:47 PM", "03:02 PM", "03:17 PM"],
    ["03:02 PM", "03:17 PM", "03:32 PM", "03:47 PM"],
    ["03:30 PM", "03:47 PM", "04:02 PM", "04:17 PM"],
    ["04:02 PM", "04:17 PM", "04:32 PM", "04:47 PM"],
    ["04:30 PM", "04:47 PM", "05:02 PM", "05:17 PM"],
    ["05:02 PM", "05:17 PM", "05:32 PM", "05:47 PM"],
    ["05:30 PM", "05:47 PM", "06:02 PM", "06:17 PM"],
    ["06:02 PM", "06:17 PM", "06:32 PM", "06:47 PM"],
    ["06:42 PM", "06:57 PM", "07:12 PM", "07:27 PM"],
    ["07:22 PM", "07:37 PM", "07:52 PM", "08:07 PM"],
    ["08:02 PM", "08:17 PM", "08:32 PM", "08:47 PM"]
  ];

  const terminales = [
    "Cuautla, Mor.",
    "Cuautlixco, Mor.",
    "Oaxtepec, Mor.",
    "San Carlos, Mor."
  ];

  // Mostrar resumen de búsqueda
  document.getElementById("tripOrigin").textContent = searchData.origen;

  document.getElementById("tripDestination").textContent = searchData.destino;

  const fecha = new Date(`${searchData.fecha}T12:00:00`);

  document.getElementById("tripDate").textContent =
  fecha.toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const totalPasajeros = Object.values(searchData.pasajeros)
    .reduce((total, cantidad) => total + cantidad, 0);

  document.getElementById("tripPassengers").textContent =
    `${totalPasajeros} ${totalPasajeros === 1 ? "pasajero" : "pasajeros"}`;

  // Identificar la terminal seleccionada
  const terminalIndex = terminales.indexOf(searchData.origen);

  // Mostrar corridas
  function renderCorridas() {
    scheduleList.innerHTML = "";
    corridas.forEach((corrida) => {

      const horarioSalida = corrida[terminalIndex];

      const card = document.createElement("article");

      card.className = "schedule-card";

      card.innerHTML = `
        <div class="schedule-time">
          <span>Salida</span>
          <strong>${horarioSalida}</strong>
          <small>${searchData.origen}</small>
        </div>

        <div class="schedule-route">
          <div class="route-line">
            <span class="route-dot"></span>
            <span class="route-dash"></span>
            <span class="route-dot destination-dot"></span>
          </div>

          <div class="route-labels">
            <span>${searchData.origen}</span>
            <span>Cuernavaca Casino</span>
          </div>

          <small class="arrival-note">
            Horario de llegada por confirmar
          </small>
        </div>

        <div class="schedule-price">
          <span>Precio</span>
          <strong>$105</strong>
          <small>Por pasajero</small>
        </div>

        <div class="schedule-action">
          <button type="button" disabled title="Compra no disponible todavía">
            Seleccionar
          </button>
        </div>
      `;

      scheduleList.appendChild(card);
    });
  }

  if (terminalIndex !== -1) {
    renderCorridas();
  } else {
    scheduleList.innerHTML = `<p>No hay horarios disponibles para esta terminal.</p>`;
  }
}

initSchedules();