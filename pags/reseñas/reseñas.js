const f_r = document.getElementById("form_reseña");
const mensaje = document.getElementById("mensaje");

f_r.addEventListener("submit", (e) => {
    e.preventDefault();
    mensaje.textContent="✅ Reseña realizada con éxito";
    form.reset();
})