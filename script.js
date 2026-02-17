const DATA_URL = "https://opendata-ajuntament.barcelona.cat/resources/bcn/EstadisticaPadro/pad/2023/2023_pad_m_cognom.json"; 

const button = document.getElementById("loadData");
const tableBody = document.querySelector("#dataTable tbody");
const loading = document.getElementById("loading");

button.addEventListener("click", () => {
    carregarDades();
});

function carregarDades() {
    loading.classList.remove("hidden");
    tableBody.innerHTML = "";

    fetch(DATA_URL)
        .then(response => response.json())
        .then(data => {
            console.log("Dades rebudes:", data);

            data.forEach(item => {
                const fila = document.createElement("tr");

                const cognom = document.createElement("td");
                cognom.textContent = item.COGNOM;

                const freq = document.createElement("td");
                freq.textContent = item.Valor;

                fila.appendChild(cognom);
                fila.appendChild(freq);

                tableBody.appendChild(fila);
            });

            loading.classList.add("hidden");
        })
        .catch(error => {
            console.error("Error:", error);
            loading.textContent = "Error carregant les dades.";
        });
}
