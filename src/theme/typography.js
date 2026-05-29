// ╔══════════════════════════════════════════════════════════════════════════╗
// ║  COMPAT SHIM · cf. colors.js                                             ║
// ║  L'ancien export `typography` est mappé vers le nouvel objet `font`.     ║
// ╚══════════════════════════════════════════════════════════════════════════╝
import { font, fontFamily } from './index';

// Mapping ancien → nouveau pour AiBubble / StatCard qui utilisaient `typography.body2` etc.
export const typography = {
  title:    { fontFamily: fontFamily.serif, fontWeight: '500' },
  body:     { fontFamily: fontFamily.sans },
  h1:       font.h1,
  h2:       font.h2,
  h3:       font.h3,
  h4:       font.h4,
  body1:    font.body1,
  body2:    font.body2,
  caption:  font.caption,
  overline: font.overline,
};

export default typography;
