function calcularIMC() {

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);
    const resultado = document.getElementById("resultado");

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultado.innerHTML = "<p style='color:red'>Ingrese datos válidos.</p>";
        return;
    }

    const imc = peso / (altura * altura);

    let color = "";
    let estado = "";
    let recomendacion = "";

    if (imc >= 15 && imc <= 18) {
        color = "#4CAF50";
        estado = "🟢 Estado nutricional esperado (referencial)";
        recomendacion = "Mantenga una alimentación saludable y actividad física.";
    } else if ((imc >= 13.5 && imc < 15) || (imc > 18 && imc <= 19.5)) {
        color = "#FFA726";
        estado = "🟠 Se recomienda una evaluación nutricional.";
        recomendacion = "Consulte con un profesional de salud.";
    } else {
        color = "#E53935";
        estado = "🔴 Se recomienda acudir a un establecimiento de salud.";
        recomendacion = "Es importante realizar una evaluación médica.";
    }

    resultado.innerHTML = `
        <div style="border-left:8px solid ${color};padding:15px;background:#f8f8f8;border-radius:10px;">
            <h2>IMC: ${imc.toFixed(2)}</h2>
            <h3 style="color:${color};">${estado}</h3>
            <p>${recomendacion}</p>
            <hr>
            <small><strong>Aviso:</strong> Esta calculadora es únicamente una herramienta educativa y referencial. No sustituye la evaluación de un profesional de la salud. En niños, el IMC debe interpretarse considerando la edad y el sexo.</small>
        </div>
    `;
}