// ===============================
// OBTENER CARRITO
// ===============================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


// ===============================
// CARGAR DATOS DEL USUARIO LOGEADO
// ===============================

let usuario = JSON.parse(localStorage.getItem("usuario"));

if(usuario){

    document.getElementById("nombreCliente").value =
    usuario.nombre || "";

    document.getElementById("apellidosCliente").value =
    usuario.apellidos || "";

    document.getElementById("correoCliente").value =
    usuario.correo || "";

}


// ===============================
// MOSTRAR RESUMEN DEL PEDIDO
// ===============================

function mostrarResumen(){

    const resumen = document.getElementById("resumenPedido");
    const totalPago = document.getElementById("totalPago");

    if(!resumen || !totalPago){
        return;
    }

    resumen.innerHTML = "";

    let suma = 0;

    if(carrito.length === 0){

        resumen.innerHTML = `
        <div class="alert alert-warning">
            No hay productos en el carrito.
        </div>
        `;

        totalPago.innerHTML = "S/ 0.00";

        return;

    }

    carrito.forEach(producto=>{

        let subtotal = producto.precio * producto.cantidad;

        suma += subtotal;

        resumen.innerHTML += `

        <div class="mb-3">

            <strong>${producto.nombre}</strong>

            <br>

            Cantidad: ${producto.cantidad}

            <br>

            Subtotal: S/ ${subtotal.toFixed(2)}

        </div>

        <hr>

        `;

    });

    totalPago.innerHTML = "S/ " + suma.toFixed(2);

}

mostrarResumen();


// ===============================
// MÉTODOS DE PAGO
// ===============================

const metodosPago =
document.querySelectorAll('input[name="pago"]');

const zonaPago =
document.getElementById("zonaPago");

metodosPago.forEach(metodo=>{

    metodo.addEventListener("change",()=>{

        if(metodo.value==="Yape"){

            zonaPago.innerHTML=`

            <div class="alert alert-info">

            📱 Pago por Yape

            <br>

            Número:

            <strong>928 758 379</strong>

            <br><br>

            Espere la aprobación del administrador.

            </div>

            `;

        }

        if(metodo.value==="Plin"){

            zonaPago.innerHTML=`

            <div class="alert alert-info">

            💜 Pago por Plin

            <br>

            Número:

            <strong>928 758 379</strong>

            <br><br>

            Espere la aprobación del administrador.

            </div>

            `;

        }

        if(metodo.value==="Tarjeta"){

            zonaPago.innerHTML=`

            <div class="alert alert-warning">

            💳 Complete los datos de su tarjeta.

            </div>

            `;

        }

        if(metodo.value==="Contra entrega"){

            zonaPago.innerHTML=`

            <div class="alert alert-success">

            🚚 Pago contra entrega.

            Puede pagar al recibir el producto.

            </div>

            `;

        }

    });

});


// ===============================
// FINALIZAR COMPRA
// ===============================

function finalizarCompra(){

    let celular =
    document.getElementById("celularCliente").value.trim();

    let direccion =
    document.getElementById("direccionCliente").value.trim();

    if(celular==="" || direccion===""){

        alert("❌ Complete celular y dirección");

        return;

    }

    let metodo =
    document.querySelector('input[name="pago"]:checked');

    if(!metodo){

        alert("❌ Seleccione método de pago");

        return;

    }

    let metodoPago = metodo.value;

    let estado="Pendiente";

    if(
        metodoPago==="Yape" ||
        metodoPago==="Plin" ||
        metodoPago==="Tarjeta"
    ){

        estado="Esperando aprobación";

    }

    let pedido={

        nombre:
        document.getElementById("nombreCliente").value,

        apellidos:
        document.getElementById("apellidosCliente").value,

        correo:
        document.getElementById("correoCliente").value,

        celular:
        celular,

        direccion:
        direccion,

        productos:
        carrito,

        total:
        document.getElementById("totalPago").innerText,

        metodoPago:
        metodoPago,

        estado:
        estado,

        fecha:
        new Date().toLocaleString()

    };

    let pedidos =
    JSON.parse(localStorage.getItem("pedidos")) || [];

    pedidos.push(pedido);

    localStorage.setItem(
        "pedidos",
        JSON.stringify(pedidos)
    );

    // ===============================
    // DESCONTAR STOCK
    // ===============================

    let stockProductos =
    JSON.parse(localStorage.getItem("stockProductos")) || [];

    carrito.forEach(producto=>{

        let encontrado =
        stockProductos.find(p=>p.id==producto.id);

        if(encontrado){

            encontrado.stock =
            encontrado.stock - producto.cantidad;

            if(encontrado.stock<0){

                encontrado.stock=0;

            }

        }

    });

    localStorage.setItem(
        "stockProductos",
        JSON.stringify(stockProductos)
    );

    // ===============================
    // VACIAR CARRITO
    // ===============================

    localStorage.removeItem("carrito");

    alert("✅ Compra registrada correctamente");

    window.location.href="comprobante.html";

}