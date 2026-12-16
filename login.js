// ===============================
// LOGIN DE USUARIO
// ===============================


const formularioLogin = document.getElementById("formLogin");


formularioLogin.addEventListener("submit", function(e){

    e.preventDefault();



    let correo = document.getElementById("correoLogin").value;


    let password = document.getElementById("passwordLogin").value;



    // Obtener lista de usuarios registrados

    let usuarios = JSON.parse(
        localStorage.getItem("usuarios")
    ) || [];




    // Buscar usuario

    let usuarioEncontrado = usuarios.find(usuario =>

        usuario.correo === correo &&

        usuario.password === password

    );





    if(usuarioEncontrado){



        // Crear sesión

        localStorage.setItem(
            "sesion",
            "activo"
        );




        // Guardar usuario que está conectado

        localStorage.setItem(
            "usuario",
            JSON.stringify(usuarioEncontrado)
        );





        // Mostrar nombre arriba

        localStorage.setItem(
            "nombreUsuario",
            usuarioEncontrado.nombre
        );





        alert(
            "✅ Bienvenido " + usuarioEncontrado.nombre
        );




        window.location.href="index.html";




    }else{



        alert(
            "❌ Correo o contraseña incorrectos"
        );


    }



});