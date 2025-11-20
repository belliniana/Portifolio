const botaoTema = document.getElementById("temaToggle");

if (botaoTema) {
    botaoTema.addEventListener("click", () => {
        document.body.classList.toggle("dark");
    });
}

function contatoSite() {
    document.getElementById("formSite").style.display = "block";
}

function contatoGmail() {
    const assunto = encodeURIComponent("Contato pelo portfólio");
    const corpo = encodeURIComponent("Olá Ana, gostaria de falar sobre...");
    window.location.href = `mailto:bellinianaluiza@outlook.com?subject=${assunto}&body=${corpo}`;
}

function contatoWhats() {
    const texto = encodeURIComponent("Olá Ana! Vim pelo seu portfólio.");
    window.open(`https://wa.me/5511980523876?text=${texto}`, "_blank");
}

const form = document.getElementById("formSite");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        alert("Mensagem enviada com sucesso!");

        form.reset();
        form.style.display = "none";
    });
}