let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const lista = document.getElementById("listaCarrito");

const total = document.getElementById("total");

function mostrarCarrito(){

    lista.innerHTML="";

    let suma=0;

    carrito.forEach((producto,index)=>{

        let subtotal=producto.precio*producto.cantidad;

        suma+=subtotal;

        lista.innerHTML+=`

        <tr>

            <td>${producto.nombre}</td>

            <td>S/ ${producto.precio.toFixed(2)}</td>

            <td>${producto.cantidad}</td>

            <td>S/ ${subtotal.toFixed(2)}</td>

            <td>

                <button class="btn btn-danger"

                onclick="eliminar(${index})">

                Eliminar

                </button>

            </td>

        </tr>

        `;

    });

    total.innerHTML="S/ "+suma.toFixed(2);

}

function eliminar(i){

    carrito.splice(i,1);

    localStorage.setItem("carrito",JSON.stringify(carrito));

    mostrarCarrito();

}

mostrarCarrito();


// ==============================
// VALIDAR LOGIN ANTES DE PAGAR
// ==============================


function irAPago(){


    let sesion = localStorage.getItem("sesion");


    if(sesion === "activo"){


        window.location.href="pago.html";


    }else{


        alert("⚠️ Debes iniciar sesión para continuar");


        window.location.href="login.html";


    }


}