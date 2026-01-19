const iconContainers = document.querySelectorAll('.icon-container');

iconContainers.forEach(container => {
    const likeButton = container.querySelector('.like-button');
    const likedButton = container.querySelector('.liked-button');

    likeButton.addEventListener('click', () => {
        likeButton.style.display = 'none';  // Oculta el botón con el icono vacío
        likedButton.style.display = 'block';  // Muestra el botón con el icono lleno
    });

    likedButton.addEventListener('click', () => {
        likedButton.style.display = 'none';  // Oculta el botón con el icono lleno
        likeButton.style.display = 'block';  // Muestra el botón con el icono vacío
    });
});
