import fs from 'fs';
import path from 'path';
import chokidar from 'chokidar';
import { ESCRITORIO, REGLAS } from './config.js';
import { esArchivoIgnorable, obtenerRutaUnica } from './helpers.js';

// Inicializa el vigilante en la raíz del Escritorio
const watcher = chokidar.watch(ESCRITORIO, {
  ignoreInitial: false, // Revisa también archivos que ya estaban antes de iniciar
  depth: 0,             // Solo vigila archivos sueltos en el Escritorio (no subcarpetas)
  awaitWriteFinish: {
    stabilityThreshold: 1000, // Espera 1s a que OneDrive/Word terminen de escribir
    pollInterval: 100
  }
});

// Evento que se dispara al guardar un archivo nuevo o renombrar uno existente
watcher.on('add', (rutaArchivo) => {
  const nombreOriginal = path.basename(rutaArchivo);

  if (esArchivoIgnorable(nombreOriginal)) return;

  for (const [prefijo, carpetaDestino] of Object.entries(REGLAS)) {
    // Compara sin importar si escribiste el prefijo en mayúsculas o minúsculas
    if (nombreOriginal.toUpperCase().startsWith(prefijo.toUpperCase())) {
      try {
        // Crea la carpeta de la materia si aún no existe
        fs.mkdirSync(carpetaDestino, { recursive: true });

        // Recorta el prefijo del nombre
        const nombreLimpio = nombreOriginal.slice(prefijo.length);
        const rutaDestinoFinal = obtenerRutaUnica(carpetaDestino, nombreLimpio);

        // Mueve el archivo
        fs.renameSync(rutaArchivo, rutaDestinoFinal);
        console.log(`[MOVIDO] ${nombreOriginal} -> UTM/${path.basename(carpetaDestino)}/${path.basename(rutaDestinoFinal)}`);
      } catch (error) {
        console.error(`[ERROR] Falló al mover "${nombreOriginal}":`, error.message);
      }
      break; // Detiene el ciclo una vez que encuentra su carpeta
    }
  }
});

console.log(`Vigilancia activa en: ${ESCRITORIO}`);