// ===============================
// SISTEMA DE COMENTARIOS
// ===============================


let comentarios = JSON.parse(
    localStorage.getItem("comentarios")
) || [];



// Guardar comentario


function guardarComentario(){


    let nombre = document.getElementById("nombreComentario").value;


    let producto = document.getElementById("productoComentario").value;


    let texto = document.getElementById("textoComentario").value;


    let estrellas = document.getElementById("estrellas").value;



    let nuevoComentario = {


        nombre:nombre,


        producto:producto,


        comentario:texto,


        estrellas:estrellas,


        fecha:new Date().toLocaleDateString()


    };



    comentarios.push(nuevoComentario);



    localStorage.setItem(
        "comentarios",
        JSON.stringify(comentarios)
    );



    alert("✅ Comentario enviado correctamente");


    mostrarComentarios();


}





// Mostrar comentarios


function mostrarComentarios(){


    const lista = document.getElementById("listaComentarios");


    if(!lista){

        return;

    }



    lista.innerHTML="";



    comentarios.forEach(comentario=>{


        lista.innerHTML += `


        <div class="card mb-3 shadow-sm">


        <div class="card-body">


        <h5>

        ${comentario.nombre}

        </h5>



        <p>

        Producto:
        ${comentario.producto}

        </p>



        <p>

        ${"⭐".repeat(comentario.estrellas)}

        </p>



        <p>

        ${comentario.comentario}

        </p>



        <small>

        ${comentario.fecha}

        </small>


        </div>


        </div>


        `;


    });



}


mostrarComentarios();