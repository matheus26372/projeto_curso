let dias = 0;
let horas = 0;
let minutos = 0;
let segundos = 0;

let botao = document.getElementById("BotaoProximoNivel");
botao.style.display = "none";
let numeroEscolhido = 17;

function BotaoProximoLevel() {
  botao = document.getElementById("BotaoProximoNivel");
  window.location.href = "./index2.html";
}

let cronometro = setInterval(() => {
  segundos++;
  let NovosSegundos = String(segundos).padStart(2, "0");
  document.getElementById("segundos").innerHTML = NovosSegundos;

  if (segundos == 60) {
    segundos = 0;
    let NovosSegundos = String(segundos).padStart(2, "0");
    document.getElementById("segundos").innerHTML = NovosSegundos;

    minutos++;
    let NovosMinutos = String(minutos).padStart(2, "0");
    document.getElementById("minutos").innerHTML = NovosMinutos;

    if (minutos == 3) {
      let TempoAcabado = clearInterval(cronometro);
      document.getElementById("cronometroFim").innerHTML = "SEU TEMPO ACABOU";
      document.getElementById("texto").remove();
      document.getElementById("enviar").remove();
      document.getElementById("MaioriaMensagens").remove();
      document.getElementById("desafio").remove();
    }
  }
}, 1000);

document.getElementById("enviar").addEventListener("click", () => {
  let texto = document.getElementById("texto").value.trim();
  let verifica = Number(texto);

  if (
    /[@#$%&*()_\-+={}[\]|\\/:;"'<>,.!?~`^°¢£¥€§ªºqwertyuiopasdfghjklçzxcvbnm~^`´]/.test(
      texto,
    )
  ) {
    document.getElementById("MaioriaMensagens").innerHTML =
      "VOCE NAO PODE DIGITAR ISSO!";
  } else if (document.getElementById("texto").value === "") {
    document.getElementById("MaioriaMensagens").innerHTML =
      "VOCE NAO DIGITOU NADA!";
  } else if (verifica > 20 || verifica < 1) {
    document.getElementById("MaioriaMensagens").innerHTML =
      "ESSE NUMERO NAO PODE SER DIGITADO!";
  } else if (verifica == numeroEscolhido) {
    document.getElementById("MaioriaMensagens").innerHTML =
      "VOCE PASSOU DO PRIMEIRO DESAFIO PARABENS!";
    botao.style.display = "block";
  } else {
    document.getElementById("MaioriaMensagens").innerHTML =
      "VOCE ERROU O NUMERO!";
  }
});
