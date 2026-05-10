function calcPromedio() {
    let n1 = document.getElementById('n1').value * 0.25;
    let n2 = document.getElementById('n2').value * 0.25;
    let n3 = document.getElementById('n3').value * 0.50;
    document.getElementById('res').innerText = "Promedio: " + (n1 + n2 + n3).toFixed(1);
};