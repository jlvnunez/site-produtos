document.addEventListener('DOMContentLoaded', () => {
            const links = document.querySelectorAll('.link-item');
            
            // Animação de entrada cascata
            links.forEach((link, index) => {
                setTimeout(() => {
                    link.classList.add('appear');
                }, 150 * index);
            });

            // Registro de clique simples (Log no console)
            links.forEach(link => {
                link.addEventListener('click', function() {
                    console.log("Clique registrado no link: " + this.getAttribute('data-name'));
                });
            });
        });