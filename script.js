function wyslij() {

    let pole = document.getElementById("wiadomosc");
    let tekst = pole.value;

    if(tekst === "") return;

    let chat = document.getElementById("chat");

    let blok = document.createElement("div");
    blok.className = "jolanta";

    let obraz = document.createElement("img");
    obraz.src = "Jolka.jpg";
    obraz.alt = "Jolanta Nowak";

    let paragraf = document.createElement("p");
    paragraf.textContent = tekst;

    blok.appendChild(obraz);
    blok.appendChild(paragraf);

    chat.appendChild(blok);

    chat.scrollTop = chat.scrollHeight;

    pole.value = "";
}

function losowa() {

    let odpowiedzi = [
        "Świetnie!",
        "Kto gra główną rolę?",
        "Lubisz filmy Tego reżysera?",
        "Będę 10 minut wcześniej",
        "Może kupimy sobie popcorn?",
        "Ja wolę Colę",
        "Zaproszę jeszcze Grześka",
        "Tydzień temu też byłem w kinie na Diunie",
        "Ja funduję bilety"
    ];

    let los = Math.floor(Math.random() * 9);

    let chat = document.getElementById("chat");

    let blok = document.createElement("div");
    blok.className = "krzysztof";

    let obraz = document.createElement("img");
    obraz.src = "Krzysiek.jpg";
    obraz.alt = "Krzysztof Łukasiński";

    let paragraf = document.createElement("p");
    paragraf.textContent = odpowiedzi[los];

    blok.appendChild(obraz);
    blok.appendChild(paragraf);

    chat.appendChild(blok);

    chat.scrollTop = chat.scrollHeight;
}