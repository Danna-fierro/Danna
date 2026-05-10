function calcularAgua() {
    let m = document.getElementById('m3').value;
    let c = document.getElementById('costo').value;
    document.getElementById('res').innerText = "Total: $" + (m * c).toFixed(2);
};