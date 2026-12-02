let items = [];

function showView() {
    const hash = location.hash.slice(1) || 'start';
    const [id, query] = hash.split('?');
    const target = document.getElementById(id);

    document.querySelectorAll('.view').forEach(view => {
        view.hidden = view.id !== (
            target && target.classList.contains('view')
            ? id : 'start'
        );
    });

    if (id === 'szczegoly') {
        const params = new URLSearchParams(query);
        showDetails(params.get('id'));
    }
}

async function loadItems() {
    try {
        const response = await fetch('data.json');

        if (!response.ok) {
            throw new Error('Błąd pobierania danych');
        }

        items = await response.json();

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

        showView();

    } catch (error) {
        document.getElementById('lista-przedmiotow').textContent =
            'Nie udało się wczytać przedmiotów.';

        document.getElementById('dane-przedmiotu').textContent =
            'Nie udało się wczytać danych przedmiotu.';
    }
}

function showDetails(id) {
    const item = items.find(item => String(item.id) === id);
    const details = document.getElementById('dane-przedmiotu');

    if (!item) {
        details.textContent = 'Nie znaleziono przedmiotu.';
        return;
    }

    details.innerHTML = `
        <h2>${item.nazwa}</h2>
        <p><strong>Kategoria:</strong> ${item.kategoria}</p>
        <p><strong>Miejsce znalezienia:</strong> ${item.miejsce}</p>
        <p><strong>Data znalezienia:</strong> ${item.data}</p>
        <p><strong>Miejsce odbioru:</strong> ${item.odbior}</p>
        <p><strong>Opis:</strong> ${item.opis}</p>
        <p><strong>Wartość szacunkowa:</strong> ${item.wartosc} zł</p>
    `;
}

window.addEventListener('hashchange', showView);

showView();
loadItems();
