// Conexión con la plataforma donde se publica el juego.
//
// En GitHub Pages e itch.io no se carga nada extra. Cuando el juego corre
// en CrazyGames, se carga su SDK y se le avisa cuándo empieza y termina
// cada partida (requisito de su lanzamiento básico).
//
// El progreso del jugador también se guarda con el módulo de datos del SDK,
// así no se pierde si borra el navegador y lo sigue si entra con su cuenta
// de CrazyGames desde otro dispositivo.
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

  const conDatos = (accion) => {
    listo.then(() => {
      if (!sdk || sdk.environment === "disabled" || !sdk.data) return;
      try {
        accion(sdk.data);
      } catch (e) {
        console.warn("Error con los datos de CrazyGames", e);
      }
    });
  };

  // Le avisa a CrazyGames que el juego ya terminó de cargar. Sin esto, su
  // portal mide el tiempo de carga hasta la primera partida.
  const cargado = () => {
    listo.then(() => {
      if (!sdk || sdk.environment === "disabled") return;
      try {
        sdk.game.loadingStart();
        sdk.game.loadingStop();
      } catch (e) {
        console.warn("Error del SDK de CrazyGames", e);
      }
    });
  };

  return {
    nombre: enCrazyGames ? "crazygames" : "web",
    cargado,
    inicio: () => llamar("gameplayStart"),
    fin: () => llamar("gameplayStop"),
    // true cuando el jugador silenció el audio desde la página de CrazyGames.
    silenciado: () => {
      try {
        return !!(sdk && sdk.game && sdk.game.settings && sdk.game.settings.muteAudio);
      } catch (e) {
        return false;
      }
    },
    // Guarda el progreso (texto JSON) en CrazyGames.
    guardar: (texto) => conDatos((datos) => datos.setItem("cazaelbug", texto)),
    // Entrega el progreso guardado en CrazyGames, o null si no hay.
    cargar: (cb) => conDatos((datos) => cb(datos.getItem("cazaelbug"))),
  };
})();
