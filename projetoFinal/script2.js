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
