
// REGISTRO DE ESTUDIANTES
const formRegistro = document.getElementById("formRegistro");

if (formRegistro) {
    formRegistro.addEventListener("submit", function(event) {
        event.preventDefault();

        const nombre = document.getElementById("nombreRegistro").value;
        const documento = document.getElementById("documento").value;
        const correo = document.getElementById("correoRegistro").value;
        const usuario = document.getElementById("usuario").value;
        const clave = document.getElementById("clave").value;
        const confirmar = document.getElementById("confirmarClave").value;

        if (clave !== confirmar) {
            alert("Las contraseñas no coinciden.");
            return;
        }

        const estudiante = {
            nombre: nombre,
            documento: documento,
            correo: correo,
            usuario: usuario,
            clave: clave
        };

        localStorage.setItem("estudiante", JSON.stringify(estudiante));

        alert("¡Registro realizado correctamente!");
        formRegistro.reset();
        window.location.href = "index.html";
    });
}


// INICIO DE SESIÓN
const formLogin = document.getElementById("formLogin");

if (formLogin) {
    formLogin.addEventListener("submit", function(event) {
        event.preventDefault();

        const usuarioIngresado = document.getElementById("usuarioLogin").value;
        const claveIngresada = document.getElementById("claveLogin").value;

        const estudiante = JSON.parse(localStorage.getItem("estudiante"));

        if (estudiante &&
            usuarioIngresado === estudiante.usuario &&
            claveIngresada === estudiante.clave) {

            alert("¡Bienvenido a BIG BANG ACADEMY!");
           window.location.href = "panel.html";

        } else {
            alert("Usuario o contraseña incorrectos.");
        }
    });
}
