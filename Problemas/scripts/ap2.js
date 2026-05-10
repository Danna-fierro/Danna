function calcularLuz() {
    let k = document.getElementById('kw').value;
    let p = document.getElementById('precio').value;
    document.getElementById('res').innerText = "Pago CLS: $" + (k * p).toFixed(2);
};