
const FLOWABLE_API = "http://localhost:8080/flowable-rest/service";
const AUTH_HEADER = "Basic " + btoa(window.APP_CONFIG.flowableUser + ":" + window.APP_CONFIG.flowablePass);

const listaTareas = document.getElementById("lista-tareas");
const modal = document.getElementById("modal-formulario");
const btnNuevoLead = document.getElementById("btn-nuevo-lead");
const btnNuevaCampana = document.getElementById("btn-nueva-campana");
const btnRefrescar = document.getElementById("btn-refrescar");
const btnCerrar = document.querySelector(".cerrar");
const btnGuardar = document.getElementById("btn-guardar");

// Eventos
document.addEventListener("DOMContentLoaded", cargarTareas);
btnRefrescar.addEventListener("click", cargarTareas);
btnNuevoLead.addEventListener("click", () => modal.classList.remove("oculto"));
btnCerrar.addEventListener("click", () => modal.classList.add("oculto"));
btnGuardar.addEventListener("click", guardarLead);
btnNuevaCampana.addEventListener("click", iniciarCampana);

// 1. Registrar un Lead
async function guardarLead() {
    const nombreCliente = document.getElementById("nombreCliente").value;
    const nombreMascota = document.getElementById("nombreMascota").value;
    const canalOrigen = document.getElementById("canalOrigen").value;
    const fechaCumple = document.getElementById("fechaCumple").value;
    const compra = document.getElementById("quiereComprar").value === "true";

    try {
        const res = await fetch(`${FLOWABLE_API}/runtime/process-instances`, {
            method: "POST",
            headers: {
                "Authorization": AUTH_HEADER,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                processDefinitionKey: "to_be_leads"
            })
        });

        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
        const proc = await res.json();

        const resTasks = await fetch(
            `${FLOWABLE_API}/runtime/tasks?processInstanceId=${proc.id}`,
            {
                headers: {
                    "Authorization": AUTH_HEADER
                }
            }
        );

        if (!resTasks.ok) throw new Error(`Error HTTP: ${resTasks.status}`);

        const tasks = await resTasks.json();

        if (tasks.data.length === 0) {
            throw new Error("No se encontro la tarea inicial");
        }

        const taskId = tasks.data[0].id;

        const resComplete = await fetch(
            `${FLOWABLE_API}/runtime/tasks/${taskId}`,
            {
                method: "POST",
                headers: {
                    "Authorization": AUTH_HEADER,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    action: "complete",
                    variables: [
                        { name: "nombreCliente", value: nombreCliente },
                        { name: "nombreMascota", value: nombreMascota },
                        { name: "canalOrigen", value: canalOrigen },
                        { name: "fechaCumple", value: fechaCumple },
                        { name: "quiereComprar", value: compra }
                    ]
                })
            }
        );

        if (!resComplete.ok) {
            throw new Error(`Error al completar: ${resComplete.status}`);
        }

        modal.classList.add("oculto");

        Swal.fire({
            title: "¡Lead registrado!",
            text: "Los datos fueron ingresados al proceso y las tareas han sido generadas.",
            icon: "success",
            confirmButtonColor: "#27ae60",
            confirmButtonText: "Entendido"
        });

        cargarTareas();

    } catch (error) {
        Swal.fire(
            "Error",
            "No se pudo registrar el lead: " + error.message,
            "error"
        );
    }
}

// 2. Iniciar una Campana de Difusion Masiva
async function iniciarCampana() {
    try {
        const res = await fetch(
            `${FLOWABLE_API}/runtime/process-instances`,
            {
                method: "POST",
                headers: {
                    "Authorization": AUTH_HEADER,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    processDefinitionKey: "to_be_oportunidades_difusion",
                    businessKey: "CAMPANA-" + Date.now()
                })
            }
        );

        if (!res.ok) {
            throw new Error(`Error HTTP: ${res.status}`);
        }

        Swal.fire({
            title: "¡Campaña iniciada!",
            text: "El sistema consultará las fechas especiales. Actualiza las tareas para continuar.",
            icon: "success",
            confirmButtonColor: "#27ae60",
            confirmButtonText: "Entendido"
        }).then(() => {
            cargarTareas();
        });

    } catch (error) {
        Swal.fire(
            "Error",
            "No se pudo iniciar la campaña: " + error.message,
            "error"
        );
    }
}

// 3. Cargar Tareas en la Bandeja
async function cargarTareas() {
    listaTareas.innerHTML = '<p class="loading">Cargando...</p>';

    try {
        const res = await fetch(`${FLOWABLE_API}/runtime/tasks`, {
            headers: {
                "Authorization": AUTH_HEADER
            }
        });

        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);

        const data = await res.json();

        listaTareas.innerHTML = "";

        if (data.data.length === 0) {
            listaTareas.innerHTML = "<p>No hay tareas pendientes.</p>";
            return;
        }

        for (const tarea of data.data) {
            const resVars = await fetch(
                `${FLOWABLE_API}/runtime/tasks/${tarea.id}/variables`,
                {
                    headers: {
                        "Authorization": AUTH_HEADER
                    }
                }
            );

            let nombreCliente = "No aplica";

            if (resVars.ok) {
                const variables = await resVars.json();
                const varNombre = variables.find(
                    v => v.name === "nombreCliente"
                );

                if (varNombre) {
                    nombreCliente = varNombre.value;
                }
            }

            const div = document.createElement("div");
            div.className = "tarea-card";

            const informacion = document.createElement("div");

            const titulo = document.createElement("h3");
            titulo.textContent = tarea.name;

            const cliente = document.createElement("p");
            cliente.style.margin = "5px 0";
            cliente.style.color = "#555";
            cliente.textContent = "Cliente: " + nombreCliente;

            informacion.appendChild(titulo);
            informacion.appendChild(cliente);

            const boton = document.createElement("button");
            boton.className = "btn-completar";
            boton.textContent = "Completar";

            boton.addEventListener("click", () => {
                completarTarea(tarea.id, tarea.name);
            });

            div.appendChild(informacion);
            div.appendChild(boton);

            listaTareas.appendChild(div);
        }

    } catch (error) {
        listaTareas.textContent =
            "Error al cargar tareas: " + error.message;
    }
}

// 4. Completar Tareas
async function completarTarea(taskId, taskName) {
    try {
        let variables = [];

        if (taskName === "Registrar resultado individual") {
            const result = await Swal.fire({
                title: "¿El cliente compró?",
                text: "Indica el resultado del seguimiento individual.",
                icon: "question",
                showDenyButton: true,
                showCancelButton: true,
                confirmButtonColor: "#27ae60",
                denyButtonColor: "#e74c3c",
                confirmButtonText: "Sí, compró",
                denyButtonText: "No, no compró",
                cancelButtonText: "Cancelar"
            });

            if (!result.isConfirmed && !result.isDenied) {
                return;
            }

            variables.push({
                name: "compro",
                value: result.isConfirmed,
                type: "boolean"
            });
        }

        const res = await fetch(
            `${FLOWABLE_API}/runtime/tasks/${taskId}`,
            {
                method: "POST",
                headers: {
                    "Authorization": AUTH_HEADER,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    action: "complete",
                    variables: variables
                })
            }
        );

        if (!res.ok) {
            throw new Error(`Error HTTP: ${res.status}`);
        }

        cargarTareas();

    } catch (error) {
        Swal.fire(
            "Error",
            "Error al completar tarea: " + error.message,
            "error"
        );
    }
}



// 5. Iniciar seguimiento individual
document.getElementById("btn-seguimiento")
    .addEventListener("click", iniciarSeguimiento);

async function iniciarSeguimiento() {
    try {
        const resultado = await Swal.fire({
            title: "Nuevo seguimiento",
            text: "Ingresa el nombre del cliente interesado",
            input: "text",
            inputPlaceholder: "Nombre del cliente",
            showCancelButton: true,
            confirmButtonText: "Iniciar seguimiento",
            cancelButtonText: "Cancelar",
            confirmButtonColor: "#27ae60",
            inputValidator: (value) => {
                if (!value || !value.trim()) {
                    return "Debes ingresar el nombre del cliente";
                }
            }
        });

        if (!resultado.isConfirmed) return;

        const nombreCliente = resultado.value.trim();
        const referencia = "OPORTUNIDAD-" + Date.now();

        const res = await fetch(
            `${FLOWABLE_API}/runtime/process-instances`,
            {
                method: "POST",
                headers: {
                    "Authorization": AUTH_HEADER,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    processDefinitionKey:
                        "to_be_oportunidades_seguimiento",
                    businessKey: referencia,
                    variables: [
                        {
                            name: "nombreCliente",
                            value: nombreCliente,
                            type: "string"
                        }
                    ]
                })
            }
        );

        if (!res.ok) {
            throw new Error(`Error HTTP: ${res.status}`);
        }

        await Swal.fire({
            title: "¡Seguimiento iniciado!",
            text: "Se creo una instancia independiente para " + nombreCliente,
            icon: "success",
            confirmButtonText: "Entendido"
        });

        cargarTareas();

    } catch (error) {
        Swal.fire(
            "Error",
            "No se pudo iniciar el seguimiento: " + error.message,
            "error"
        );
    }
}
