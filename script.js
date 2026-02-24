
    let carrito = [];
    const modal = document.getElementById("modalCarrito");
    const btnAbrir = document.querySelector(".btn-cart");
    const btnCerrar = document.querySelector(".close-btn");

    // Abrir ventana al hacer clic en el carrito del menú
    btnAbrir.onclick = () => modal.style.display = "block";

    // Cerrar al tocar la X
    btnCerrar.onclick = () => modal.style.display = "none";

    // Función para añadir al carrito
    document.querySelectorAll('.btn-secondary').forEach((boton, index) => {
        boton.onclick = () => {
            const nombre = boton.parentElement.querySelector('h3').innerText;
            const precioText = boton.parentElement.querySelector('.price').innerText;
            const precio = parseFloat(precioText.replace('$', ''));

            carrito.push({ nombre, precio });
            actualizarInterfaz();
        };
    });

    function actualizarInterfaz() {
        // Actualizar número en el menú
        btnAbrir.innerText = `🛒 Carrito (${carrito.length})`;

        // Actualizar lista dentro del modal
        const lista = document.getElementById("lista-carrito");
        lista.innerHTML = "";
        let total = 0;

        carrito.forEach(item => {
            const li = document.createElement("li");
            li.innerText = `${item.nombre} - $${item.precio}`;
            lista.appendChild(li);
            total += item.precio;
        });

        document.getElementById("total-precio").innerText = `$${total}`;
    }




    let contadorCarrito = 0;
    const botonCarrito = document.querySelector('.btn-cart');

    // Seleccionamos todos los botones de los productos
    const botonesAñadir = document.querySelectorAll('.btn-secondary');

    botonesAñadir.forEach(boton => {
        boton.addEventListener('click', () => {
            contadorCarrito++;
            // Actualizamos el texto del botón del menú
            botonCarrito.innerText = `🛒 Carrito (${contadorCarrito})`;
            alert("¡Producto añadido al Merequetengue!");
        });
    });
