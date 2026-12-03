import { View, useWindowDimensions } from 'react-native';
import Svg, { Text as SvgText } from 'react-native-svg';

import { WORDMARK_COLORS } from './styles';

const MAX_WIDTH = 340;
const HORIZONTAL_MARGIN = 40;

/** Nombre "BOLE XPRESS" y eslogan, escalados al ancho de pantalla. */
export function BrandWordmark() {
  const { width } = useWindowDimensions();
  const svgWidth = Math.min(width - HORIZONTAL_MARGIN, MAX_WIDTH);

  return (
    <>
      <View style={{ width: svgWidth }}>
        <Svg width="100%" height="145" viewBox="0 0 340 145">
          <SvgText
            x="170"
            y="65"
            fontSize="66"
            fontWeight="900"
            fill={WORDMARK_COLORS.title}
            textAnchor="middle"
            letterSpacing="-2"
          >
            BOLE
          </SvgText>
          <SvgText
            x="170"
            y="119"
            fontSize="48"
            fontWeight="900"
            fill={WORDMARK_COLORS.title}
            textAnchor="middle"
            letterSpacing="1"
          >
            XPRESS
          </SvgText>
        </Svg>
      </View>

      <Svg width={svgWidth} height={35} viewBox="0 0 340 35">
        <SvgText
          x="170"
          y="22"
          fontSize="13"
          fontWeight="600"
          fill={WORDMARK_COLORS.slogan}
          textAnchor="middle"
          letterSpacing="3"
        >
          TUS ENCOMIENDAS SEGURAS
        </SvgText>
      </Svg>
    </>
  );
}
