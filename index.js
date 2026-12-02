import fs from 'fs';
import path from 'path';
import chokidar from 'chokidar';
import { ESCRITORIO, REGLAS } from './config.js';
import { esArchivoIgnorable, obtenerRutaUnica } from './helpers.js';

function procesarArchivo(rutaArchivo) {
  // Asegura que el archivo esté directamente en el Escritorio y no dentro de una subcarpeta
  if (path.dirname(rutaArchivo) !== ESCRITORIO) return;

  const nombreOriginal = path.basename(rutaArchivo);
  if (esArchivoIgnorable(nombreOriginal)) return;

  for (const [prefijo, carpetaDestino] of Object.entries(REGLAS)) {
    if (nombreOriginal.toUpperCase().startsWith(prefijo.toUpperCase())) {
      try {
        fs.mkdirSync(carpetaDestino, { recursive: true });

        const nombreLimpio = nombreOriginal.slice(prefijo.length);
        const rutaDestinoFinal = obtenerRutaUnica(carpetaDestino, nombreLimpio);

        fs.renameSync(rutaArchivo, rutaDestinoFinal);
        console.log(`[MOVIDO] ${nombreOriginal} -> ${path.basename(carpetaDestino)}/${path.basename(rutaDestinoFinal)}`);
      } catch (error) {
        console.error(`[ERROR] Falló al mover "${nombreOriginal}":`, error.message);
      }
      break;
    }
  }
}

const watcher = chokidar.watch(ESCRITORIO, {
  ignoreInitial: false,
  depth: 1, // <-- Cambio clave para Chokidar v6 en Windows
  awaitWriteFinish: {
    stabilityThreshold: 1000,
    pollInterval: 100
  }
});

watcher
  .on('add', (ruta) => {
    console.log('[EVENTO ADD]', path.basename(ruta));
    procesarArchivo(ruta);
  })
  .on('error', (error) => console.error('[ERROR WATCHER]', error));

console.log(`Vigilancia activa en: ${ESCRITORIO}`);