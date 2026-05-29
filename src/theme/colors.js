// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  COMPAT SHIM · ne pas créer de nouvelles importations vers ce fichier.   ║
// ║  Tout est dans theme/index.js. Ce shim existe juste pour que les anciens ║
// ║  imports `from '../theme/colors'` continuent à fonctionner pendant la    ║
// ║  migration. À supprimer une fois que plus aucun fichier ne l'importe.    ║
// ╚══════════════════════════════════════════════════════════════════════════╝
export { colors, colors as default } from './index';
