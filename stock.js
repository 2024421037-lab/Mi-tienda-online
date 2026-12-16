// ===============================
// CONTROL DE STOCK
// ===============================


let stockProductos = JSON.parse(
    localStorage.getItem("stockProductos")
) || [

{
    id:"1",
    nombre:"Cereal de Cebada Clásico",
    stock:600
},


{
    id:"2",
    nombre:"Cereal de Cebada con Miel",
    stock:500
},


{
    id:"3",
    nombre:"Pack Familiar",
    stock:400
}

];



// Guardar stock

localStorage.setItem(
    "stockProductos",
    JSON.stringify(stockProductos)
);




// ===============================
// MOSTRAR STOCK EN PRODUCTOS
// ===============================


document.querySelectorAll(".stock-producto")
.forEach(elemento => {


    let id = elemento.dataset.id;


    let producto = stockProductos.find(
        p => p.id == id
    );



    if(producto){


        if(producto.stock > 0){


            elemento.innerHTML =
            producto.stock + " unidades";


        }else{


            elemento.innerHTML =
            "Agotado";


        }


    }


});