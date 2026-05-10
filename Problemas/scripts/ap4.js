function calcularAhorro() {
    let s = document.getElementById('sueldo').value;
    let ahorroTotal = (s * 0.15) * 4 * 12; // 15% semanal por 48 semanas
    document.getElementById('res').innerText = "Ahorro Anual: $" + ahorroTotal.toFixed(2);
};