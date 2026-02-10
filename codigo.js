function ingresar() {
    let nombre = document.getElementById("nombre").value.trim();
    let edad = Number(document.getElementById("edad").value);
    let genero = document.getElementById("genero").value;

    if (nombre === "" || genero === "") {
        alert("COMPLETA LA INFORMACIÓN REQUERIDA");
        return;
    }

    if (!/^[A-ZÁÉÍÓÚÑ\s]+$/i.test(nombre)) {
        alert("SOLO SE PERMITEN LETRAS EN EL NOMBRE");
        return;
    }

    if (isNaN(edad) || edad < 1 || edad > 100) {
        alert("ERROR: INGRESE UNA EDAD VÁLIDA ENTRE 1 Y 100 AÑOS");
        return;
    }

    if (edad < 11 || edad > 13) {
        let continuar = confirm(
            "Esta página está dirigida a estudiantes de octavo año (11 a 13 años).\n¿Deseas continuar?"
        );
        if (!continuar) return;
    }

    let saludo =
        genero === "F" ? "BIENVENIDA" :
        genero === "M" ? "BIENVENIDO" :
        "BIENVENID@";

    document.getElementById("mensaje").innerText = `${saludo} ${nombre}`;

    document.getElementById("login").style.display = "none";
    document.getElementById("contenido").style.display = "block";
}

function mostrarSeccion(id) {
    document.querySelectorAll("section").forEach(sec => {
        sec.style.display = "none";
    });
    document.getElementById(id).style.display = "block";
}

function toggleTexto(boton) {
    const contenido = boton.nextElementSibling;
    contenido.classList.toggle("oculto");
    boton.textContent =
        contenido.classList.contains("oculto")
        ? "📘 ¿QUÉ SIGNIFICA?"
        : "📕 OCULTAR";
}

