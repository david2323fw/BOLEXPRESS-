import { Pressable, Text, View } from 'react-native';

import type { DeliveryMode } from '../../hooks/use-catalog-order';
import { styles } from './styles';

const OPTIONS: { id: DeliveryMode; emoji: string; title: string; description: string }[] = [
  {
    id: 'delivery',
    emoji: '🏠',
    title: 'Que me lo traigan',
    description: 'Lo llevamos a donde marques en el mapa',
  },
  {
    id: 'send',
    emoji: '🎁',
    title: 'Enviarlo a alguien',
    description: 'Lo entregamos a otro usuario BOLEXPRESS',
  },
];

type Props = {
  selected: DeliveryMode;
  onSelect: (mode: DeliveryMode) => void;
};

export function DeliveryModeSelector({ selected, onSelect }: Props) {
  return (
    <View style={styles.row}>
      {OPTIONS.map((option) => {
        const active = option.id === selected;
        return (
          <Pressable
            key={option.id}
            style={[styles.option, active && styles.optionActive]}
            onPress={() => onSelect(option.id)}
            accessibilityRole="radio"
            accessibilityState={{ selected: active }}
          >
            <Text style={styles.emoji}>{option.emoji}</Text>
            <Text style={[styles.title, active && styles.titleActive]}>{option.title}</Text>
            <Text style={styles.description}>{option.description}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
