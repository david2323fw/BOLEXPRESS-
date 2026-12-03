import type { TabListProps } from 'expo-router/ui';
import { View } from 'react-native';

import { styles } from './tabs.styles.web';

export function CustomTabList(props: TabListProps) {
  return (
    <View {...props} style={styles.tabListContainer}>
      <View style={styles.innerContainer}>{props.children}</View>
    </View>
  );
}
