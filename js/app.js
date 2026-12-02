const integrantes = [
    {
        nombre: "Franco Nemocon",
        descripcion: "Aprendiz de Análisis y Desarrollo de Software. Me gusta aprender cosas nuevas, aportar orden en los trabajos en grupo y buscar soluciones prácticas.",
        evidencias: [
            "Actividad 1: Mapa mental sobre qué es la comunicación y sus elementos.",
            "Actividad 2: Escrito breve sobre la comunicación asertiva en el desarrollo de software.",
            "Actividad 3: Participación en el reto de tipos de comunicación."
        ],
        reflexion: "Al terminar este trimestre entendí que comunicarse bien es tan importante como saber programar. Aprendí a decir mis ideas con más seguridad y respeto."
    },
    {
        nombre: "Integrante 2",
        descripcion: "Estudiante interesado en la tecnología y el trabajo en equipo. Escucho las ideas de mis compañeros y ayudo a organizar las entregas.",
        evidencias: [
            "Actividad 1: Cuadro comparativo entre comunicación pasiva, agresiva y asertiva.",
            "Actividad 2: Ejemplo de diálogo asertivo con un cliente.",
            "Actividad 3: Apoyo en el diseño de esta página web."
        ],
        reflexion: "Lo más valioso que aprendí fue escuchar antes de responder. Escuchar con paciencia evita errores y mejora el ambiente del grupo."
    },
    {
        nombre: "Integrante 3",
        descripcion: "Aprendiz responsable y enfocado en los detalles. Apoyo la revisión de cada actividad para entregar todo a tiempo.",
        evidencias: [
            "Actividad 1: Infografía sobre la importancia de saber escuchar.",
            "Actividad 2: Análisis de un problema resuelto con comunicación asertiva.",
            "Actividad 3: Revisión final de textos y reflexiones del blog."
        ],
        reflexion: "Esta formación me ayudó a manejar mejor los desacuerdos y aceptar consejos para mejorar mi trabajo de forma tranquila."
    }
];

function cargarIntegrantes() {
    let html = "";
    for (let persona of integrantes) {
        html += `
            <div class="tarjeta">
                <h3>${persona.nombre}</h3>
                <p>${persona.descripcion}</p>
            </div>
        `;
    }
    document.getElementById("lista-integrantes").innerHTML = html;
}

function cargarEvidencias(filtro) {
    let html = "";
    for (let persona of integrantes) {
        if (filtro === "Todos" || persona.nombre === filtro) {
            let lista = "";
            for (let trabajo of persona.evidencias) {
                lista += `<li>${trabajo}</li>`;
            }
            html += `
                <div class="tarjeta">
                    <h3>Trabajos de ${persona.nombre}</h3>
                    <ul>${lista}</ul>
                </div>
            `;
        }
    }
    document.getElementById("lista-evidencias").innerHTML = html;
}

function cargarBotones() {
    let html = `<button onclick="cargarEvidencias('Todos')">Todos</button>`;
    for (let persona of integrantes) {
        html += `<button onclick="cargarEvidencias('${persona.nombre}')">${persona.nombre}</button>`;
    }
    document.getElementById("botones-filtro").innerHTML = html;
}

function cargarReflexiones() {
    let html = "";
    for (let persona of integrantes) {
        html += `
            <div class="tarjeta">
                <h3>Reflexión de ${persona.nombre}</h3>
                <p>${persona.reflexion}</p>
            </div>
        `;
    }
    document.getElementById("lista-reflexiones").innerHTML = html;
}

cargarIntegrantes();
cargarBotones();
cargarEvidencias("Todos");
cargarReflexiones();
