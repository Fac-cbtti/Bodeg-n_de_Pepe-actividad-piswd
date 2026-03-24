const radios = document.querySelectorAll('input[name="entrega"]');
const direccion = document.querySelector('input[placeholder="Dirección"]');
const form = document.getElementById("formPedido");
const mensaje = document.getElementById("mensaje");
const agregarBtn = document.getElementById("agregarProducto");


radios.forEach(radio => {
    radio.addEventListener("change", () => {
        if (radio.value === "retiro" && radio.checked) {
            direccion.style.display = "none";
        } else {
            direccion.style.display = "block";
        }
    });
});
//Agregar más productos
agregarBtn.addEventListener("click", () => {
    const nuevo = document.querySelector(".producto").cloneNode(true);
    document.querySelector(".formulario").insertBefore(nuevo, agregarBtn);
});

//Envío del formulario
form.addEventListener("submit", (e) => {
    e.preventDefault();
    mensaje.textContent = "Pedido realizado con éxito";
    form.reset();
});