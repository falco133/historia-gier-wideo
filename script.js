// script.js

// Funkcja do obsługi przełączania zakładek
function setupTabs() {
    const tabLinks = document.querySelectorAll('.tab-list a');
    const tabContents = document.querySelectorAll('.tab-content');

    tabLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); // Zapobiega domyślnej akcji (przejścia do #)

            // Ukryj wszystkie sekcje z treścią
            tabContents.forEach(content => {
                content.classList.remove('active');
            });

            // Usuń klasę 'active' ze wszystkich linków
            tabLinks.forEach(item => {
                item.classList.remove('active');
            });

            // Pokaż odpowiednią sekcję z treścią
            const targetId = this.getAttribute('href');
            const targetContent = document.querySelector(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            
				// Przewiń widok do góry wybranego kontentu
                document.querySelector('.content').scrollTop = 0;
			}

            // Ustaw kliknięty link jako aktywny
            this.classList.add('active');
        });
    });
}

// Uruchom funkcję, gdy strona zostanie w pełni załadowana
document.addEventListener('DOMContentLoaded', setupTabs);