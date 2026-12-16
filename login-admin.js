// ===============================
// LOGIN ADMINISTRADOR
// ===============================


const formularioAdmin = document.getElementById("formAdmin");



if(formularioAdmin){


formularioAdmin.addEventListener("submit", function(e){


    e.preventDefault();



    let usuario = document
    .getElementById("usuarioAdmin")
    .value
    .trim();



    let password = document
    .getElementById("passwordAdmin")
    .value
    .trim();





    // DATOS DEL ADMINISTRADOR

    if(
        usuario === "Manuel" &&
        password === "123456"
    ){


        // Crear sesión administrador

        localStorage.setItem(
            "adminSesion",
            "activo"
        );



        alert(
            "✅ Bienvenido administrador"
        );



        window.location.href =
        "administrador.html";



    }else{


        alert(
            "❌ Usuario o contraseña incorrectos"
        );


    }



});


}