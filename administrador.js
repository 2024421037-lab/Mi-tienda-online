// ===============================
// OBTENER PEDIDOS GUARDADOS
// ===============================

let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];



const lista = document.getElementById("listaPedidos");

const cantidadPedidos = document.getElementById("cantidadPedidos");

const ventasTotales = document.getElementById("ventasTotales");

const productosVendidos = document.getElementById("productosVendidos");

const cantidadVendida = document.getElementById("cantidadVendida");

const ingresosTotales = document.getElementById("ingresosTotales");

// ===============================
// RESUMEN DEL ADMINISTRADOR
// ===============================


let totalVentas = 0;

let totalProductos = 0;

let cantidadProductos = 0;




pedidos.forEach(pedido => {



    // Calcular ventas

    let monto = pedido.total.replace("S/ ", "");


    totalVentas += parseFloat(monto);




    // Calcular productos vendidos

    pedido.productos.forEach(producto => {


        totalProductos += 1;


        cantidadProductos += producto.cantidad;


    });



});





// Mostrar resumen


if(cantidadPedidos){

    cantidadPedidos.innerHTML = pedidos.length;

}



if(ventasTotales){

    ventasTotales.innerHTML =

    "S/ " + totalVentas.toFixed(2);

}



if(productosVendidos){

    productosVendidos.innerHTML = totalProductos;

}



if(cantidadVendida){

    cantidadVendida.innerHTML = cantidadProductos;

}



if(ingresosTotales){

    ingresosTotales.innerHTML =

    "S/ " + totalVentas.toFixed(2);

}






// ===============================
// MOSTRAR PEDIDOS
// ===============================


if(pedidos.length === 0){


    lista.innerHTML = `


    <div class="alert alert-warning">


    No hay pedidos registrados todavía.


    </div>


    `;


}else{



pedidos.forEach((pedido,index)=>{



lista.innerHTML += `



<div class="card shadow mb-4">


<div class="card-body">



<h4 class="text-success">


📦 Pedido N° ${index + 1}


</h4>



<hr>



<p>

<strong>Cliente:</strong>

${pedido.nombre} ${pedido.apellidos}

</p>




<p>

<strong>Correo:</strong>

${pedido.correo}

</p>




<p>

<strong>Celular:</strong>

${pedido.celular}

</p>




<p>

<strong>Dirección:</strong>

${pedido.direccion}

</p>




<p>

<strong>Fecha:</strong>

${pedido.fecha || "No registrada"}

</p>

<p>

<strong>Método de pago:</strong>

${pedido.metodoPago || "No registrado"}

</p>


<p>

<strong>Comprobante:</strong>

${pedido.comprobante || "Pago contra entrega"}

</p>



<h5>

🛒 Productos:

</h5>




<ul>


${pedido.productos.map(producto => `


<li>


${producto.nombre}

- Cantidad: ${producto.cantidad}


</li>



`).join("")}



</ul>





<h4>


💰 Total:

${pedido.total}


</h4>





<h5>


Estado:


<span class="badge
${
pedido.estado === "Pendiente"
? "bg-warning"

: pedido.estado === "Esperando aprobación"
? "bg-danger"

: pedido.estado === "Preparando"
? "bg-info"

: pedido.estado === "En camino"
? "bg-primary"

: "bg-success"
}
">

${pedido.estado || "Pendiente"}

</span>


</h5>







<button 

class="btn btn-success"

onclick="aprobarPago(${index})">

✅ Aprobar pago

</button>


<button 

class="btn btn-warning ms-2"

onclick="rechazarPago(${index})">

❌ Rechazar pago

</button>




<button 

class="btn btn-primary ms-2"

onclick="cambiarEstado(${index})">

🚚 Cambiar estado

</button>

<button 

class="btn btn-danger ms-2"

onclick="eliminarPedido(${index})">


Eliminar pedido


</button>



</div>


</div>



`;



});



}






// ===============================
// ELIMINAR PEDIDO
// ===============================


function eliminarPedido(index){



    pedidos.splice(index,1);



    localStorage.setItem(

        "pedidos",

        JSON.stringify(pedidos)

    );



    location.reload();


}
// ===============================
// GRÁFICO DE ESTADOS DE PEDIDOS
// ===============================

const grafico = document.getElementById("graficoVentas");

if(grafico){

    let pendientes = 0;
    let preparando = 0;
    let camino = 0;
    let entregados = 0;

    pedidos.forEach(pedido=>{

        if(pedido.estado === "Pendiente"){
            pendientes++;
        }

        if(pedido.estado === "Preparando"){
            preparando++;
        }

        if(pedido.estado === "En camino"){
            camino++;
        }

        if(pedido.estado === "Entregado"){
            entregados++;
        }

    });

    new Chart(grafico,{

        type:"doughnut",

        data:{

            labels:[
                "Pendientes",
                "Preparando",
                "En camino",
                "Entregados"
            ],

            datasets:[{

                data:[
                    pendientes,
                    preparando,
                    camino,
                    entregados
                ],

                backgroundColor:[
                    "#ffc107",
                    "#dc3545",
                    "#0d6efd",
                    "#198754"
                ]

                }]

        },

       options:{

    responsive:true,

    maintainAspectRatio:true,

    aspectRatio:4

}

    });

}




// ===============================
// CAMBIAR ESTADO
// ===============================



// ===============================
// CAMBIAR ESTADO DEL PEDIDO
// ===============================

function cambiarEstado(index){

    let estadoActual = pedidos[index].estado;

    switch(estadoActual){

        case "Pendiente":

            pedidos[index].estado = "Preparando";

        break;

        case "Preparando":

            pedidos[index].estado = "En camino";

        break;

        case "En camino":

            pedidos[index].estado = "Entregado";

        break;

        default:

            pedidos[index].estado = "Pendiente";

        break;

    }

    localStorage.setItem(
        "pedidos",
        JSON.stringify(pedidos)
    );

    location.reload();

}




// ===============================
// APROBAR PAGO
// ===============================

function aprobarPago(index){


    if(pedidos[index].estado !== "Esperando aprobación"){

        alert("Este pedido no necesita aprobación de pago");

        return;

    }


    pedidos[index].estado = "Preparando";


    // DESCONTAR STOCK

    let stock = JSON.parse(
        localStorage.getItem("stockProductos")
    ) || [];



    pedidos[index].productos.forEach(productoCompra=>{


        let productoStock = stock.find(
            producto => producto.id == productoCompra.id
        );


        if(productoStock){

            productoStock.stock -= productoCompra.cantidad;

        }


    });



    localStorage.setItem(
        "stockProductos",
        JSON.stringify(stock)
    );



    localStorage.setItem(
        "pedidos",
        JSON.stringify(pedidos)
    );


    alert("✅ Pago aprobado correctamente");


    location.reload();

}





// ===============================
// RECHAZAR PAGO
// ===============================


function rechazarPago(index){


pedidos[index].estado = "Rechazado";

    localStorage.setItem(
        "pedidos",
        JSON.stringify(pedidos)
    );


    alert("❌ Pago rechazado");


    location.reload();


}


// ===============================
// CERRAR SESIÓN ADMINISTRADOR
// ===============================


function cerrarSesionAdmin(){


    localStorage.removeItem(
        "adminSesion"
    );


    alert(
        "✅ Sesión cerrada correctamente"
    );


    window.location.href =
    "login-admin.html";


}