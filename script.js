function calcularCarbono(){

    let area = Number(document.getElementById("area").value);
    let diesel = Number(document.getElementById("diesel").value);
    let fertilizante = Number(document.getElementById("fertilizante").value);
    let arvores = Number(document.getElementById("arvores").value);

    // Cálculo simples de emissão
    let emissaoDiesel = diesel * 2.6;
    let emissaoFertilizante = fertilizante * 1.8;

    // Redução pelas árvores
    let capturaCarbono = arvores * 0.4;

    let total = emissaoDiesel + emissaoFertilizante - capturaCarbono;

    if(total < 0){
        total = 0;
    }

    let texto = document.getElementById("resultadoTexto");

    texto.innerHTML = `
        🌿 Emissão estimada: <strong>${total.toFixed(2)} kg de CO₂</strong>
    `;

    // Barra visual
    let porcentagem = total / 50;

    if(porcentagem > 100){
        porcentagem = 100;
    }

    let barra = document.getElementById("barra");

    barra.style.width = porcentagem + "%";

    if(total < 100){
        barra.style.background = "green";
    } else if(total < 300){
        barra.style.background = "orange";
    } else {
        barra.style.background = "red";
    }
}