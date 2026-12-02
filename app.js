function showView() {
    const id = location.hash.slice(1) || 'start';
    const target = document.getElementById(id);

    document.querySelectorAll('.view').forEach(view => {
        view.hidden = view.id !== (
            target && target.classList.contains('view')
            ? id : 'start'
        );
    });
}

window.addEventListener('hashchange', showView);
showView();
async function loadItems() {
    try {
        const response = await fetch('data.json');

        if (!response.ok) {
            throw new Error('Błąd pobierania danych');
        }

        const items = await response.json();
        const lista = document.getElementById('lista-przedmiotow');

        lista.innerHTML = '';

        items.forEach(item => {
            const element = document.createElement('article');
            element.className = 'przedmiot';

            element.innerHTML = `
                <h2>${item.nazwa}</h2>
                <p>Kategoria: ${item.kategoria}</p>
                <p>Miejsce: ${item.miejsce}</p>
                <p>Data znalezienia: ${item.data}</p>
                <a href="#szczegoly?id=${item.id}">
                    Zobacz szczegóły
                </a>
            `;

            lista.appendChild(element);
        });

    } catch (error) {
        document.getElementById('lista-przedmiotow').textContent =
            'Nie udało się wczytać przedmiotów.';
    }
}

loadItems();
