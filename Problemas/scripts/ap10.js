function calcHotel() {
    let n = document.getElementById('noches').value;
    let t = document.getElementById('tarifa').value;
    document.getElementById('res').innerText = "Cobro Total: $" + (n * t);
};