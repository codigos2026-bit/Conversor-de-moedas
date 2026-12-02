const form = document.getElementById("form");

 form.addEventListener("submit", async (event) => {
    event.preventDefault();

    await converter();
 
});

async function converter() {

    const valor = Number(document.getElementById("valor").value);
    const fromSelect = document.getElementById("from").value;
    const toSelect = document.getElementById("to").value;
    const result = document.getElementById("result");

   
    if (!Number.isFinite(valor) || valor <= 0) {
        result.innerHTML = "Insira um valor válido!";
        return;
    }

    if (fromSelect === toSelect) {
        result.innerHTML = `${valor.toFixed(2)} ${fromSelect}`;
        return;
    }

    try {
        const resposta = await fetch(
           `https://api.frankfurter.dev/v1/latest?base=${fromSelect}&symbols=${toSelect}`
        );
        
        const dados = await resposta.json();
        
        const cotacao = dados.rates[toSelect];

        if (!cotacao){
            throw new Error("Não foi possível consultar a cotação. ");
        }

        const convertido = valor * cotacao;

        result.innerHTML = `
            ${valor.toFixed(2)} ${fromSelect} equivale a
            <strong>${convertido.toFixed(2)} ${toSelect}</strong>
        `;

    } catch (erro) {

      result.innerHTML = "Erro ao relizar a conversão.";

      console.error(erro);
    }  
}
