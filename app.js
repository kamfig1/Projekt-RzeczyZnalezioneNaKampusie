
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
    
const aktywnyWidok =
    target && target.classList.contains('view')
    ? id : 'start';

document.querySelectorAll('nav a').forEach(link => {
    const aktywny =
        link.getAttribute('href') === '#' + aktywnyWidok ||
        (aktywnyWidok === 'szczegoly' &&
         link.getAttribute('href') === '#lista');

    link.classList.toggle('aktywny', aktywny);

    if (aktywny) {
        link.setAttribute('aria-current',
            aktywnyWidok === 'szczegoly' ? 'location' : 'page');
    } else {
        link.removeAttribute('aria-current');
    }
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

        const originalItems = await response.json();

        const savedItems = JSON.parse(
            localStorage.getItem('campusfind-items') || '[]'
        );

        items = [...originalItems, ...savedItems];

        renderItems();
        showView();

    } catch (error) {
        document.getElementById('lista-przedmiotow').textContent =
            'Nie udało się wczytać przedmiotów.';

        document.getElementById('dane-przedmiotu').textContent =
            'Nie udało się wczytać danych przedmiotu.';
    }
}

function renderItems() {
    const lista = document.getElementById('lista-przedmiotow');


lista.innerHTML = '';
document.getElementById('podglad-przedmiotu').textContent =
    'Wybierz przedmiot z listy, aby zobaczyć jego szczegóły.';
const szukanaFraza = document
    .getElementById('wyszukiwarka')
    .value.trim().toLowerCase();

const wybranaKategoria = document
    .getElementById('filtr-kategorii').value;

const wyniki = items.filter(item => {
    const tekst = [
        item.nazwa,
        item.kategoria,
        item.miejsce,
        item.opis
    ].join(' ').toLowerCase();

    const pasujeTekst = tekst.includes(szukanaFraza);

    const pasujeKategoria =
        wybranaKategoria === '' ||
        item.kategoria.toLowerCase() ===
        wybranaKategoria.toLowerCase();

    return pasujeTekst && pasujeKategoria;
});

document.getElementById('liczba-wynikow').textContent =
    'Liczba wyników: ' + wyniki.length;

if (wyniki.length === 0) {
    lista.textContent = 'Nie znaleziono przedmiotów.';
    return;
}

wyniki.forEach(item => {

        const element = document.createElement('article');
        element.className = 'przedmiot';

        const heading = document.createElement('h2');
        heading.textContent = item.nazwa;
        element.appendChild(heading);

        [
            `Kategoria: ${item.kategoria}`,
            `Miejsce: ${item.miejsce}`,
            `Data znalezienia: ${item.data}`
        ].forEach(text => {
            const paragraph = document.createElement('p');
            paragraph.textContent = text;
            element.appendChild(paragraph);
        });

        const link = document.createElement('a');
        link.href = '#szczegoly?id=' + encodeURIComponent(item.id);
        link.textContent = 'Zobacz szczegóły';

   
const przyciskPodgladu = document.createElement('button');

przyciskPodgladu.type = 'button';
przyciskPodgladu.textContent = 'Pokaż podgląd';
przyciskPodgladu.className = 'przycisk-podgladu';
przyciskPodgladu.setAttribute('aria-pressed', 'false');

przyciskPodgladu.addEventListener('click', function() {

    document.querySelectorAll('.przedmiot').forEach(karta => {
        karta.classList.remove('wybrany');
    });

    document.querySelectorAll('.przycisk-podgladu')
        .forEach(przycisk => {
            przycisk.setAttribute('aria-pressed', 'false');
            przycisk.textContent = 'Pokaż podgląd';
        });

    element.classList.add('wybrany');

    przyciskPodgladu.setAttribute('aria-pressed', 'true');
    przyciskPodgladu.textContent = 'Wybrany przedmiot';

    pokazPodglad(item);
});

element.appendChild(przyciskPodgladu);
element.appendChild(link);
lista.appendChild(element);

    });
}

function pokazPodglad(item) {
    const podglad = document.getElementById('podglad-przedmiotu');

    podglad.innerHTML = '';

    const naglowek = document.createElement('h3');
    naglowek.textContent = item.nazwa;
    podglad.appendChild(naglowek);

    const informacje = [
        ['Kategoria', item.kategoria],
        ['Miejsce znalezienia', item.miejsce],
        ['Data znalezienia', item.data],
        ['Miejsce odbioru', item.odbior],
        ['Opis', item.opis || 'Brak opisu']
    ];

    informacje.forEach(([etykieta, wartosc]) => {
        const akapit = document.createElement('p');
        const strong = document.createElement('strong');

        strong.textContent = etykieta + ': ';
        akapit.appendChild(strong);
        akapit.appendChild(document.createTextNode(wartosc));

        podglad.appendChild(akapit);
    });

    const link = document.createElement('a');
    link.href = '#szczegoly?id=' + encodeURIComponent(item.id);
    link.textContent = 'Zobacz pełne szczegóły';
    link.className = 'przycisk-szczegoly';

    podglad.appendChild(link);
}

function showDetails(id) {
    const item = items.find(item => String(item.id) === id);
    const details = document.getElementById('dane-przedmiotu');

    details.innerHTML = '';

    if (!item) {
        details.textContent = 'Nie znaleziono przedmiotu.';
        return;
    }

    const heading = document.createElement('h2');
    heading.textContent = item.nazwa;
    details.appendChild(heading);

    const fields = [
        ['Kategoria', item.kategoria],
        ['Miejsce znalezienia', item.miejsce],
        ['Data znalezienia', item.data],
        ['Miejsce odbioru', item.odbior],
        ['Opis', item.opis || 'Brak opisu'],
        ['Wartość szacunkowa',
            item.wartosc != null && item.wartosc !== ''
            ? item.wartosc + ' zł' : 'Nie podano']
    ];

    fields.forEach(([label, value]) => {
        const paragraph = document.createElement('p');
        const strong = document.createElement('strong');

        strong.textContent = label + ': ';
        paragraph.appendChild(strong);
        paragraph.appendChild(document.createTextNode(value));

        details.appendChild(paragraph);
    });
}

const formularz = document.getElementById('formularz-zgloszenia');
const poleDaty = document.getElementById('data');

function dzisiejszaData() {
    const now = new Date();
    const rok = now.getFullYear();
    const miesiac = String(now.getMonth() + 1).padStart(2, '0');
    const dzien = String(now.getDate()).padStart(2, '0');

    return `${rok}-${miesiac}-${dzien}`;
}

poleDaty.value = dzisiejszaData();
poleDaty.max = dzisiejszaData();

function pokazBlad(id, komunikat) {
    const pole = document.getElementById(id);
    const blad = document.getElementById('blad-' + id);

    blad.textContent = komunikat;
    pole.classList.add('pole-z-bledem');
    pole.setAttribute('aria-invalid', 'true');
}

function wyczyscBledy() {
    document.querySelectorAll('.blad-pola').forEach(element => {
        element.textContent = '';
    });

    document.querySelectorAll('.pole-z-bledem').forEach(pole => {
        pole.classList.remove('pole-z-bledem');
        pole.removeAttribute('aria-invalid');
    });

    document.getElementById('komunikat-formularza')
        .textContent = '';
}

formularz.addEventListener('submit', function(event) {
    event.preventDefault();

    const komunikat = document.getElementById('komunikat-formularza');

    const nazwa = document.getElementById('nazwa').value.trim();
    const kategoria = document.getElementById('kategoria').value;
    const miejsce = document.getElementById('miejsce').value.trim();
    const data = poleDaty.value;
    const odbior = document.getElementById('odbior').value.trim();
    const opis = document.getElementById('opis').value.trim();
    const wartosc = document.getElementById('wartosc').value;

wyczyscBledy();

let poprawny = true;

if (!nazwa) {
    pokazBlad('nazwa', 'Wpisz nazwę znalezionego przedmiotu.');
    poprawny = false;
}

if (!kategoria) {
    pokazBlad('kategoria', 'Wybierz kategorię przedmiotu.');
    poprawny = false;
}

if (!miejsce) {
    pokazBlad('miejsce', 'Wpisz miejsce znalezienia przedmiotu.');
    poprawny = false;
}

if (!data) {
    pokazBlad('data', 'Wybierz datę znalezienia.');
    poprawny = false;
} else if (data > dzisiejszaData()) {
    pokazBlad('data', 'Data nie może być przyszła. Wybierz dzisiejszą lub wcześniejszą datę.');
    poprawny = false;
}

if (!odbior) {
    pokazBlad('odbior', 'Podaj miejsce odbioru przedmiotu.');
    poprawny = false;
}

const poleWartosci = document.getElementById('wartosc');

if (poleWartosci.validity.badInput ||
    poleWartosci.validity.rangeUnderflow ||
    poleWartosci.validity.stepMismatch ||
    (wartosc !== '' && !Number.isFinite(Number(wartosc)))) {

    pokazBlad('wartosc', 'Podaj poprawną kwotę nie mniejszą niż 0 zł, z maksymalnie dwoma miejscami po przecinku.');
    poprawny = false;
}

if (!poprawny) {
    komunikat.textContent = 'Popraw zaznaczone pola formularza.';

    const pierwszeBlednePole =
        document.querySelector('.pole-z-bledem');

    if (pierwszeBlednePole) {
        pierwszeBlednePole.focus();
    }

    return;
}


    if (data > dzisiejszaData()) {
        komunikat.textContent = 'Data nie może być przyszła.';
        return;
    }

    const nowyPrzedmiot = {
        id: 'nowy-' + Date.now(),
        nazwa: nazwa,
        kategoria: kategoria,
        miejsce: miejsce,
        data: data,
        odbior: odbior,
        opis: opis,
        wartosc: wartosc === '' ? null : Number(wartosc)
    };

    try {
        const savedItems = JSON.parse(
            localStorage.getItem('campusfind-items') || '[]'
        );

        savedItems.push(nowyPrzedmiot);

        localStorage.setItem(
            'campusfind-items',
            JSON.stringify(savedItems)
        );

        items.push(nowyPrzedmiot);

        renderItems();

        formularz.reset();
        poleDaty.value = dzisiejszaData();
        poleDaty.max = dzisiejszaData();

        komunikat.textContent = 'Zgłoszenie zostało dodane!';

        location.hash = 'lista';

    } catch (error) {
        komunikat.textContent = 'Nie udało się zapisać zgłoszenia.';
    }
});


document.getElementById('wyszukiwarka')
    .addEventListener('input', renderItems);

document.getElementById('filtr-kategorii')
    .addEventListener('change', renderItems);

document.getElementById('wyczysc-filtry')
    .addEventListener('click', function() {
        document.getElementById('wyszukiwarka').value = '';
        document.getElementById('filtr-kategorii').value = '';

        renderItems();
    });



document.querySelector('.skip-link')
    .addEventListener('click', function(event) {
        event.preventDefault();

        const tresc = document.getElementById('glowna-tresc');

        tresc.focus();
        tresc.scrollIntoView();
    });

window.addEventListener('hashchange', showView);

showView();
loadItems();


