async function loaddata() {
    const RESPONSE = await fetch("via000cp.com.br/ws/${cep}/jsom");

    return await RESPONSE.json();

}
let cepDigital = Number(prompt("digite um cep: "))
let dados = await loaddata();

console.log(dados)