import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BoxLogo } from './components/box-logo';
import { BrandWordmark } from './components/brand-wordmark';
import { styles } from './home-screen.styles';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <BoxLogo />
        <BrandWordmark />
      </View>
    </SafeAreaView>
  );
}
