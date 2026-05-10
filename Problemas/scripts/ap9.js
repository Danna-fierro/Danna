function calcVida() {
    let a = parseInt(document.getElementById('edad').value);
    document.getElementById('res').innerHTML = `
        Meses: ${a * 12} | Semanas: ${a * 52} <br>
        Días: ${a * 365} | Horas: ${a * 365 * 24}
    `;
};