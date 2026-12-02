import os from 'os';
import path from 'path';

// Ruta dinámica hacia tu Escritorio en OneDrive
export const ESCRITORIO = path.join(os.homedir(), 'OneDrive', 'Escritorio');

// Carpeta madre de la universidad
const CARPETA_UNI = path.join(ESCRITORIO, 'UTM');
const CUATRIMESTRE_ACTUAL = path.join(CARPETA_UNI, 'Segundo Cuatrimestre');

// Diccionario: 'PREFIJO_' -> Ruta completa de destino
export const REGLAS = {
  'PRO_': path.join(CUATRIMESTRE_ACTUAL, 'Programación Estructurada'),
  'PRB_': path.join(CUATRIMESTRE_ACTUAL, 'Probabilidad y Estadística'),
  'HSM_': path.join(CUATRIMESTRE_ACTUAL, 'Habilidades Socioemocionales y Manejo de Conflictos'),
  'CER_': path.join(CUATRIMESTRE_ACTUAL, 'Conmutación y Enrutamiento de Redes'),
  'SO_': path.join(CUATRIMESTRE_ACTUAL, 'Sistemas Operativos'),
  'CAL_': path.join(CUATRIMESTRE_ACTUAL, 'Cálculo Diferencial')
};