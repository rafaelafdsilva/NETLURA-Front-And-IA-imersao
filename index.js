alert("Bem-vindo ao Netflix!");
let nome = "Olá Rafaela!";
console.log("Página carregada com sucesso!");

document.addEventListener('DOMContentLoaded', () => {
    const profileLinks = document.querySelectorAll('.profile-link');

    profileLinks.forEach(link => {
        link.addEventListener('click', () => {
            const img = link.querySelector('img');
            const name = link.querySelector('p')?.textContent.trim();

            if (name) {
                localStorage.setItem('perfilAtivoNome', name);
            }

            if (img) {
                localStorage.setItem('perfilAtivoImagem', img.src);
            }
        });
    });
});
