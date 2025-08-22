function luasLingkaran() {
    const jariJari = parseFloat(document.getElementById('jariJari').value);

    if (jariJari <= 0) {
        document.getElementById('hasilLingkaran').innerText = "Jari-jari harus lebih dari 0!";
        return;
    }

    const phi = Math.PI;
    const luas = phi * jariJari * jariJari;

    // pake ternary operator
    let hasil = (luas % 1 === 0) ? luas.toFixed(0) : luas.toFixed(2);

    document.getElementById('hasilLingkaran').innerText =
        `Luas lingkaran dengan jari-jari ${jariJari} adalah ${hasil}cm²`;
}

function luasSegitiga() {
    const alas = parseFloat(document.getElementById('alasSegitiga').value)
    const tinggi = parseFloat(document.getElementById('tinggiSegitiga').value)

    const luas = 1/2 * alas * tinggi

    // pake ternary operator
    let hasil = (luas % 1 === 0) ? luas.toFixed(0) : luas.toFixed(2);

    document.getElementById('hasilSegitiga').innerText =
        `Luas Segitiga dengan alas ${alas}cm & tinggi ${tinggi}cm adalah ${hasil}cm²`;
}

function luasPersegiP() {
    const panjang = parseFloat(document.getElementById('panjangPersegip').value)
    const lebar = parseFloat(document.getElementById('lebarPersegip').value)

    const luas = panjang * lebar

    // pake ternary operator
    let hasil = (luas % 1 === 0) ? luas.toFixed(0) : luas.toFixed(2);

    document.getElementById('hasilPersegiP').innerText =
        `Luas Segitiga dengan panjang ${panjang}cm & lebar ${lebar}cm adalah ${hasil}cm²`;
}

function luasJajarGenjang() {
    const alas = parseFloat(document.getElementById('alasJajar').value)
    const tinggi = parseFloat(document.getElementById('tinggiJajar').value)

    const luas = alas * tinggi

    // pake ternary operator
    let hasil = (luas % 1 === 0) ? luas.toFixed(0) : luas.toFixed(2);

    document.getElementById('hasilJajar').innerText =
        `Luas Segitiga dengan alas ${alas}cm & tinggi ${tinggi}cm adalah ${hasil}cm²`;
}
