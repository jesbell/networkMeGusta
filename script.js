const likeButtons = document.querySelectorAll('.like-button');

likeButtons.forEach(button => {

    button.addEventListener('click', (event) => {

        // buscamos tarjeta que contiene el boton
        const postCard = event.target.closest('.feed-post');
        if(postCard){
            // tarjeta encontrada, buscamos el contador
            likesCount = postCard.querySelector('.like-count');

            if(likesCount){
                // contador encontrado, tomamos el valor actual, lo aumentamos y lo actualizamos
                let likes = Number(likesCount.textContent);
                likes++;
                likesCount.textContent = likes;
            }
        }

    });

});