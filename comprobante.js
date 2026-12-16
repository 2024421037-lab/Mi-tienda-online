// ===============================
// OBTENER ÚLTIMO PEDIDO
// ===============================

let pedidos = JSON.parse(
    localStorage.getItem("pedidos")
) || [];


// Tomar el último pedido realizado

let pedido = pedidos[pedidos.length - 1];



// ===============================
// ELEMENTOS
// ===============================

const datos = document.getElementById("datosCliente");

const productos = document.getElementById("productosCompra");

const total = document.getElementById("totalCompra");

const barra = document.getElementById("barraEstado");

const textoEstado = document.getElementById("textoEstado");



// ===============================
// MOSTRAR PEDIDO
// ===============================

if(pedido){

    datos.innerHTML = `

    <h5>

    Cliente: ${pedido.nombre} ${pedido.apellidos}

    </h5>


    <p>

    Correo: ${pedido.correo}

    <br>

    Celular: ${pedido.celular}

    <br>

    Dirección: ${pedido.direccion}

    <br>

    Fecha: ${pedido.fecha}

    <br>

    Estado: ${pedido.estado}

    </p>

    `;



    pedido.productos.forEach(producto=>{

        productos.innerHTML += `

        <div>

        <strong>

        ${producto.nombre}

        </strong>

        <br>

        Cantidad:
        ${producto.cantidad}

        <br>

        Precio:
        S/ ${producto.precio.toFixed(2)}

        <br>

        Subtotal:
        S/ ${(producto.precio * producto.cantidad).toFixed(2)}

        </div>

        <hr>

        `;

    });



    total.innerHTML = pedido.total;



    // ===============================
    // BARRA DE PROGRESO
    // ===============================

    if(barra){

        switch(pedido.estado){

            case "Pendiente":

                barra.style.width = "25%";

                barra.className = "progress-bar bg-warning";

                barra.innerHTML = "Pedido recibido";

                textoEstado.innerHTML = "Estado: Pendiente";

            break;



            case "Preparando":

                barra.style.width = "50%";

                barra.className = "progress-bar bg-info";

                barra.innerHTML = "Preparando";

                textoEstado.innerHTML = "Estado: Preparando";

            break;



            case "En camino":

                barra.style.width = "75%";

                barra.className = "progress-bar bg-primary";

                barra.innerHTML = "En camino";

                textoEstado.innerHTML = "Estado: En camino";

            break;



            case "Entregado":

                barra.style.width = "100%";

                barra.className = "progress-bar bg-success";

                barra.innerHTML = "Entregado";

                textoEstado.innerHTML = "Estado: Entregado";

            break;

        }

    }

}else{

    datos.innerHTML = `

    <div class="alert alert-warning">

    No existe información de compra.

    </div>

    `;

}