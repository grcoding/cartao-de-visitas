const card = document.getElementById('card');

document.addEventListener('mousemove', (e) => {
    let xAxis = (window.innerWidth / 2 - e.pageX) / 20;
    let yAxis = (window.innerHeight / 2 - e.pageY) / 20;
    
    card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
});

document.addEventListener('mouseleave', () => {
    card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    card.style.transition = "all 0.5s ease";
});

document.addEventListener('mouseenter', () => {
    card.style.transition = "none";
});

const btnCompartilhar = document.getElementById('btn-compartilhar');

btnCompartilhar.addEventListener('click', () => {
    if (navigator.share) {
        navigator.share({
            title: 'Cartão de Visitas - Grazi',
            text: 'Confira o portfólio e contatos da Grazi, Desenvolvedora Full Stack!',
            url: window.location.href
        })
        .then(() => console.log('Compartilhado com sucesso!'))
        .catch((error) => console.log('Erro ao compartilhar:', error));
    } else {
        alert("Seu navegador não suporta o compartilhamento nativo. Copie o link da barra de endereços!");
    }
});