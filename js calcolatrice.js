function somma(a, b) {
    return a + b;
}

function sottrazione(a, b) {
    return a - b;
}

function moltiplicazione(a, b) {
    return a * b;
}

function divisione(a, b) {
    if (b === 0) {
        return "Errore: divisione per zero";
    }
    return a / b;
}

function radice(a) {
    if (a < 0) {
        return "Errore: numero negativo";
    }
    return Math.sqrt(a);
}

function seno(a) {
    return Math.sin(a);
}

function coseno(a) {
    return Math.cos(a);
}

function tangente(a) {
    return Math.tan(a);
}

function calcola() {
    const op = document.getElementById("operazione").value;
    const a = parseFloat(document.getElementById("num1").value);
    const b = parseFloat(document.getElementById("num2").value);
    let risultato;

    switch (op) {
        case "somma":
            risultato = somma(a, b);
            break;
        case "sottrazione":
            risultato = sottrazione(a, b);
            break;
        case "moltiplicazione":
            risultato = moltiplicazione(a, b);
            break;
        case "divisione":
            risultato = divisione(a, b);
            break;
        case "radice":
            risultato = radice(a);
            break;
        case "seno":
            risultato = seno(a);
            break;
        case "coseno":
            risultato = coseno(a);
            break;
        case "tangente":
            risultato = tangente(a);
            break;
        default:
            risultato = "Operazione non valida";
    }

    document.getElementById("risultato").innerText = "Risultato: " + risultato;
}
