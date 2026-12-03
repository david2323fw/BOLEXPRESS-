import type { TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

import { styles } from './tabs.styles.web';

export function TabButton({ children, isFocused, ref, ...props }: TabTriggerSlotProps) {
  return (
    <Pressable {...props} style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}>
      <View style={[styles.tabButtonView, isFocused && styles.tabButtonViewFocused]}>
        <ThemedText style={[styles.tabLabel, isFocused && styles.tabLabelFocused]}>
          {children}
        </ThemedText>
      </View>
    </Pressable>
  );
}
