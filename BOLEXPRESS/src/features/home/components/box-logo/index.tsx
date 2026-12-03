import Svg, { Line, Path } from 'react-native-svg';

import { BOX_COLORS } from './styles';

/** Logo de la cajita BOLEXPRESS dibujado en SVG. */
export function BoxLogo() {
  return (
    <Svg width={150} height={145} viewBox="0 0 150 145">
      {/* Sombra */}
      <Path d="M25 48 L75 22 L125 48 L75 76 Z" fill={BOX_COLORS.shadow} />

      {/* Caras de la caja */}
      <Path d="M25 48 L75 76 L75 132 L25 103 Z" fill={BOX_COLORS.left} />
      <Path d="M75 76 L125 48 L125 103 L75 132 Z" fill={BOX_COLORS.right} />
      <Path d="M25 48 L75 22 L125 48 L75 76 Z" fill={BOX_COLORS.top} />

      {/* Cintas */}
      <Path d="M67 26 L83 34 L83 72 L67 64 Z" fill={BOX_COLORS.tape} />
      <Path d="M67 72 L83 80 L83 128 L67 119 Z" fill={BOX_COLORS.tape} />

      {/* Detalles */}
      <Line x1="75" y1="76" x2="75" y2="132" stroke={BOX_COLORS.edge} strokeWidth="1.5" />
      <Line x1="25" y1="48" x2="25" y2="103" stroke={BOX_COLORS.highlight} strokeWidth="2" />
      <Line x1="125" y1="48" x2="125" y2="103" stroke={BOX_COLORS.highlight} strokeWidth="2" />
    </Svg>
  );
}
