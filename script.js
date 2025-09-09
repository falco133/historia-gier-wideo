// script.js
function setupTabs() {
    const tabLinks = document.querySelectorAll('.tab-list a');
    const tabContents = document.querySelectorAll('.tab-content');

    tabLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();

            tabContents.forEach(content => {
                content.classList.remove('active');
            });

            tabLinks.forEach(item => {
                item.classList.remove('active');
            });

            // Pokaż odpowiednią sekcję z treścią
            const targetId = this.getAttribute('href');
            const targetContent = document.querySelector(targetId);
            if (targetContent) {
                targetContent.classList.add('active');
            
                document.querySelector('.content').scrollTop = 0;
			}

            this.classList.add('active');
        });
    });
}

document.addEventListener('DOMContentLoaded', setupTabs);
