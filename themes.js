document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme-toggle');
    const body = document.body;

    const setInitialTheme = () => {
        const stored = localStorage.getItem('netflix-theme');
        if (stored === 'light') {
            body.classList.add('light-mode');
        } else {
            body.classList.remove('light-mode');
        }
    };

    const toggleTheme = () => {
        body.classList.toggle('light-mode');
        const newTheme = body.classList.contains('light-mode') ? 'light' : 'dark';
        localStorage.setItem('netflix-theme', newTheme);
    };

    if (button) {
        button.addEventListener('click', toggleTheme);
    }

    setInitialTheme();
});

// Funcionalidade para adicionar perfil
const addProfileBtn = document.querySelector('.add-profile');
const profilesList = document.querySelector('.profiles ul ul');

addProfileBtn.addEventListener('click', () => {
    const name = prompt('Digite o nome do novo perfil:');
    if (!name) return; // Cancelado

    const imageUrl = prompt('Digite a URL da imagem do perfil (ou deixe vazio para usar uma padrão):');
    const imgSrc = imageUrl || '/assets/default-profile.jpg'; // Assumindo uma imagem padrão

    // Criar novo elemento de perfil
    const newProfile = document.createElement('li');
    newProfile.className = 'profile';
    newProfile.innerHTML = `
        <img src="${imgSrc}" alt="${name}">
        <p>${name}</p>
    `;

    // Inserir antes do botão adicionar
    profilesList.insertBefore(newProfile, addProfileBtn);
});