function calcPotencia() {
    let r = document.getElementById('r').value;
    let i = document.getElementById('i').value;
    let v = r * i;
    let p = v * i;
    document.getElementById('res').innerText = `Potencia: ${p} Watts (V=${v}v)`;
};