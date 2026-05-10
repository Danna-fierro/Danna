function calcularFinal() {
    let p = parseFloat(document.getElementById('precioArt').value);
    let desc = p * 0.80;
    let total = desc * 1.15;
    document.getElementById('res').innerHTML = `Con 20% desc: $${desc.toFixed(2)} <br> Final (+IVA): $${total.toFixed(2)}`;
};