function calcularCheque() {
    let d = parseInt(document.getElementById('dias').value);
    let hotel = d * document.getElementById('h').value;
    let comida = d * document.getElementById('c').value;
    let otros = d * 100;
    document.getElementById('res').innerHTML = `Hotel: $${hotel} <br> Comida: $${comida} <br> Otros: $${otros} <hr> Total: $${hotel+comida+otros}`;
};