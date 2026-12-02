import fs from 'fs';
import path from 'path';

/**
 * Filtra archivos del sistema operativo o temporales de programas
 * que no deben tocarse ni moverse.
 */
export function esArchivoIgnorable(nombreArchivo) {
  return (
    nombreArchivo === 'desktop.ini' ||
    nombreArchivo.startsWith('~$') ||
    nombreArchivo.endsWith('.tmp') ||
    nombreArchivo.endsWith('.crdownload')
  );
}

/**
 * Verifica si ya existe un archivo con el mismo nombre en destino.
 * Si existe, genera una variante numerada: archivo (1).pdf, archivo (2).pdf...
 */
export function obtenerRutaUnica(carpetaDestino, nombreArchivo) {
  let rutaFinal = path.join(carpetaDestino, nombreArchivo);
  if (!fs.existsSync(rutaFinal)) return rutaFinal;

  const extension = path.extname(nombreArchivo);
  const nombreBase = path.basename(nombreArchivo, extension);
  let contador = 1;

  while (fs.existsSync(rutaFinal)) {
    rutaFinal = path.join(carpetaDestino, `${nombreBase} (${contador})${extension}`);
    contador++;
  }

  return rutaFinal;
}