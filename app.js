//ert("JavaScript conectado");


// ===============================
// CONTADOR CARRITO
// ===============================

const contador = document.getElementById("contadorCarrito");


// ===============================
// CARRITO DE COMPRAS
// ===============================

let carrito = JSON.parse(
    localStorage.getItem("carrito")
) || [];


const botones = document.querySelectorAll(".agregar-carrito");



botones.forEach(boton => {


    boton.addEventListener("click",()=>{


        let stockProductos = JSON.parse(
            localStorage.getItem("stockProductos")
        ) || [];



        let productoStock = stockProductos.find(
            producto => producto.id == boton.dataset.id
        );



        if(productoStock && productoStock.stock <= 0){


            alert("❌ Producto agotado");

            return;

        }



        let producto = {


            id: boton.dataset.id,


            nombre: boton.dataset.nombre,


            precio: parseFloat(
                boton.dataset.precio
            ),


            cantidad:1


        };




        let existe = carrito.find(
            item=>item.id === producto.id
        );



        if(existe){


            if(productoStock &&
               existe.cantidad >= productoStock.stock){


                alert(
                "❌ No hay más unidades disponibles"
                );

                return;

            }


            existe.cantidad++;


        }else{


            carrito.push(producto);


        }




        localStorage.setItem(
            "carrito",
            JSON.stringify(carrito)
        );



        alert(
        "✅ " + producto.nombre +
        " fue agregado al carrito."
        );



        actualizarContador();



    });


});






function actualizarContador(){


    let total = 0;


    carrito.forEach(producto=>{


        total += producto.cantidad;


    });



    if(contador){

        contador.innerHTML = total;

    }


}


actualizarContador();





// ==========================
// BUSCADOR DE PRODUCTOS
// ==========================


const buscador =
document.getElementById("buscarProducto");


const resultado =
document.getElementById("resultadoBusqueda");



let listaProductos=[


"Cereal de Cebada Clásico",

"Cereal de Cebada con Miel",

"Pack Familiar",

"Andino Choco-Yogut",

"Andino Choco_ clusters" ,

"Mix de Cereales"


];





if(buscador){


buscador.addEventListener("keyup",()=>{


let texto =
buscador.value.toLowerCase();



resultado.innerHTML="";



if(texto===""){

return;

}



let encontrados =
listaProductos.filter(producto=>

producto.toLowerCase().includes(texto)

);





if(encontrados.length===0){


resultado.innerHTML=`

<div class="item-busqueda text-danger">

❌ Este producto no se encuentra

</div>

`;


}else{



encontrados.forEach(producto=>{


resultado.innerHTML += `


<div class="item-busqueda">

${producto}

</div>


`;


});



}



let opciones =
document.querySelectorAll(".item-busqueda");



opciones.forEach(opcion=>{


opcion.addEventListener("click",()=>{


localStorage.setItem(

"busquedaProducto",

opcion.textContent.trim().toLowerCase()

);



window.location.href="productos.html";


});


});



});


}





// ============================
// MOSTRAR USUARIO CONECTADO
// ============================


const usuarioMenu =
document.getElementById("usuarioMenu");



let usuarioActivo = JSON.parse(
    localStorage.getItem("usuario")
) || null;




if(usuarioMenu){



if(usuarioActivo){



usuarioMenu.innerHTML = `



<span class="btn btn-light">

👋 Hola ${usuarioActivo.nombre}

</span>



<button

class="btn btn-danger"

onclick="cerrarSesion()">

🚪 Salir

</button>



<a href="login-admin.html"

class="btn btn-warning">

🔐 Administrador

</a>



`;



}else{



usuarioMenu.innerHTML = `



<a href="login.html"

class="btn btn-light">

👤 Cliente

</a>



<a href="login-admin.html"

class="btn btn-warning">

🔐 Administrador

</a>



`;



}



}






function cerrarSesion(){


localStorage.removeItem("sesion");


localStorage.removeItem("usuario");



alert(
"✅ Sesión cerrada correctamente"
);



window.location.href="index.html";


}





// ===============================
// FILTRAR PRODUCTOS
// ===============================


let busqueda =
localStorage.getItem("busquedaProducto");



if(busqueda){


const productos =
document.querySelectorAll(".item-producto");



let encontrado=false;



productos.forEach(producto=>{


let nombre =
producto.querySelector(".nombre-producto")
.textContent
.toLowerCase()
.trim();





if(nombre.includes(busqueda)){


producto.style.display="";

encontrado=true;


}else{


producto.style.display="none";


}



});



if(!encontrado){


alert(
"❌ Este producto no se encuentra"
);


}



localStorage.removeItem(
"busquedaProducto"
);


}