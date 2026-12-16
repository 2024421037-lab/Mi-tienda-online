// ===============================
// REGISTRO DE USUARIOS
// ===============================


const formulario = document.getElementById("formRegistro");


formulario.addEventListener("submit", function(e){

    e.preventDefault();


    let usuario = {

        nombre: document.getElementById("nombre").value,

        apellidos: document.getElementById("apellidos").value,

        correo: document.getElementById("correo").value,

        password: document.getElementById("password").value

    };



    // Obtener usuarios existentes

    let usuarios = JSON.parse(
        localStorage.getItem("usuarios")
    ) || [];



    // Verificar si el correo ya existe

    let existe = usuarios.find(
        u => u.correo === usuario.correo
    );



    if(existe){

        alert("❌ Este correo ya está registrado");

        return;

    }



    // Agregar nuevo usuario

    usuarios.push(usuario);



    // Guardar todos los usuarios

    localStorage.setItem(
        "usuarios",
        JSON.stringify(usuarios)
    );



    // Guardar usuario activo

    localStorage.setItem(
        "usuario",
        JSON.stringify(usuario)
    );



    localStorage.setItem(
        "nombreUsuario",
        usuario.nombre
    );



    alert("✅ Registro realizado correctamente");


    window.location.href="pago.html";


});