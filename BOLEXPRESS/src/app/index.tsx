
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, {
  Text as SvgText,
  Path,
  Rect,
  Polygon,
  Line,
} from 'react-native-svg';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const svgWidth = Math.min(width - 40, 340);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        {/* LOGO DE LA CAJITA */}
        <Svg width={150} height={145} viewBox="0 0 150 145">

          {/* Sombra */}
          <Path
            d="M25 48 L75 22 L125 48 L75 76 Z"
            fill="#8F3000"
          />

          {/* Parte izquierda */}
          <Path
            d="M25 48 L75 76 L75 132 L25 103 Z"
            fill="#FFFFFF"
          />

          {/* Parte derecha */}
          <Path
            d="M75 76 L125 48 L125 103 L75 132 Z"
            fill="#FFC078"
          />

          {/* Parte superior */}
          <Path
            d="M25 48 L75 22 L125 48 L75 76 Z"
            fill="#FFE0B2"
          />

          {/* Cinta superior */}
          <Path
            d="M67 26 L83 34 L83 72 L67 64 Z"
            fill="#FF8C00"
          />

          {/* Cinta frontal izquierda */}
          <Path
            d="M67 72 L83 80 L83 128 L67 119 Z"
            fill="#FF8C00"
          />

          {/* Detalles de la caja */}
          <Line
            x1="75"
            y1="76"
            x2="75"
            y2="132"
            stroke="#A84A0B"
            strokeWidth="1.5"
          />

          <Line
            x1="25"
            y1="48"
            x2="25"
            y2="103"
            stroke="#FFFFFF"
            strokeWidth="2"
          />

          <Line
            x1="125"
            y1="48"
            x2="125"
            y2="103"
            stroke="#FFFFFF"
            strokeWidth="2"
          />

        </Svg>

        {/* NOMBRE BOLEXPRESS */}
        <View style={{ width: svgWidth }}>
          <Svg width="100%" height="145" viewBox="0 0 340 145">

            <SvgText
              x="170"
              y="65"
              fontSize="66"
              fontWeight="900"
              fill="#FFFFFF"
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
              fill="#FFFFFF"
              textAnchor="middle"
              letterSpacing="1"
            >
              XPRESS
            </SvgText>

          </Svg>
        </View>

        {/* ESLOGAN */}
        <Svg width={svgWidth} height={35} viewBox="0 0 340 35">
          <SvgText
            x="170"
            y="22"
            fontSize="13"
            fontWeight="600"
            fill="#FFE0C2"
            textAnchor="middle"
            letterSpacing="3"
          >
            TUS ENCOMIENDAS SEGURAS
          </SvgText>
        </Svg>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FF6600',
    paddingHorizontal: 20,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
