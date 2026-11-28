// Conexión con la plataforma donde se publica el juego.
//
// En GitHub Pages e itch.io no se carga nada extra. Cuando el juego corre
// en CrazyGames, se carga su SDK y se le avisa cuándo empieza y termina
// cada partida (requisito de su lanzamiento básico).
//
// Para probar la integración por fuera de CrazyGames, abre el juego con
// ?crazygames al final de la dirección.

const Plataforma = (() => {
  const enCrazyGames =
    /crazygames/i.test(location.hostname) ||
    /crazygames/i.test(document.referrer) ||
    new URLSearchParams(location.search).has("crazygames");

  let sdk = null;

  const listo = enCrazyGames
    ? new Promise((resolve) => {
        const s = document.createElement("script");
        s.src = "https://sdk.crazygames.com/crazygames-sdk-v3.js";
        s.onload = async () => {
          try {
            await window.CrazyGames.SDK.init();
            sdk = window.CrazyGames.SDK;
          } catch (e) {
            console.warn("No se pudo iniciar el SDK de CrazyGames", e);
          }
          resolve();
        };
        s.onerror = () => resolve();
        document.head.appendChild(s);
      })
    : Promise.resolve();

  const llamar = (metodo) => {
    listo.then(() => {
      if (!sdk || sdk.environment === "disabled") return;
      try {
        sdk.game[metodo]();
      } catch (e) {
        console.warn("Error del SDK de CrazyGames", e);
      }
    });
  };

  return {
    nombre: enCrazyGames ? "crazygames" : "web",
    inicio: () => llamar("gameplayStart"),
    fin: () => llamar("gameplayStop"),
  };
})();
