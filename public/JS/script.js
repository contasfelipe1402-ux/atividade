const formulario = document.querySelector(".form-contato");

if (formulario) {
    formulario.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Obrigado pela mensagem! Em breve retornarei o contato.");
        formulario.reset();
    });
}