const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme');

// Verifica se já existe um tema salvo no navegador
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }    
}

toggleSwitch.addEventListener('change', switchTheme, false);

function openModal(imgSrc) {
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("imgModal");
    modal.style.display = "flex";
    modalImg.src = imgSrc;
    document.body.style.overflow = "hidden"; // Trava o scroll ao ver a foto
}

function closeModal() {
    const modal = document.getElementById("modal");
    modal.style.display = "none";
    document.body.style.overflow = "auto"; // Destrava o scroll
}