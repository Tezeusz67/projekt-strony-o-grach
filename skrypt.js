const kolory = ["#FF9900", "#CCFF33", "#99FF00", "#FF99CC"];
document.body.style.backgroundColor =
    kolory[Math.floor(Math.random() * kolory.length)];

const gry = [
    ["Minecraft", "Budujesz domy i kopiesz surowce w kwadratowym swiecie."],
    ["Cyberpunk 2077", "RPG w klimacie sci-fi, wykonujesz zadania w świecie pełnym nowoczesnosci. (Zlagowana gra od twórców Wiedźmina"],
    ["Wiedźmin 3", "Gra RPG w świecie fantasy, walka z potworami, wykonywanie zleceń, podąrzanie za głownym wątkiem. (Najlepsza gra jaka powstała a do tego Polska"],
    ["GTA V", "Gra akcji w otwartym świecie, jazda samochodami, strzelanie i wykonywanie zadań. (popularna gra streamingowa"],
    ["FIFA 23", "Gra o piłkarzach. (bardzo łatwo można się zdenerwować"]
];

function wyswietlGry(lista) {
    const div = document.getElementById("listaGier");
    div.innerHTML = "";

    lista.forEach(function (gra) {
        div.innerHTML += `
            <div class="karta">
                <h3>${gra[0]}</h3>
                <p>${gra[1]}</p>
            </div>
        `;
    });
}

function filtrujGry() {
    const tekst = document.getElementById("szukaj").value.toLowerCase();

    const przefiltrowane = gry.filter(function (gra) {
        return gra[0].toLowerCase().includes(tekst);
    });

    wyswietlGry(przefiltrowane);
}

function zaloguj() {
    const login = document.getElementById("loginInput").value;
    const p = document.getElementById("powitanie");

    if (login === "") {
        p.innerText = "Proszę uzupełnić login!";
    } else {
        p.innerText = "Witaj " + login + "!";
    }
}

wyswietlGry(gry);
