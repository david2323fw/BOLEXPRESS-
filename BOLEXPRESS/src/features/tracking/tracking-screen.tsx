import { router } from 'expo-router';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HistoryCard } from './components/history-card';
import { SendRequestCard } from './components/send-request-card';
import { TrackingCard } from './components/tracking-card';
import { UserCodeCard } from './components/user-code-card';
import { MOCK_SHIPMENT, MOCK_USER_CODE } from './data/mock-tracking';
import { styles } from './tracking-screen.styles';

export default function TrackingScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <SendRequestCard onPress={() => router.navigate('/formulario')} />
        <UserCodeCard code={MOCK_USER_CODE} />
        <HistoryCard />
        <TrackingCard shipment={MOCK_SHIPMENT} />
      </ScrollView>
    </SafeAreaView>
  );
}
