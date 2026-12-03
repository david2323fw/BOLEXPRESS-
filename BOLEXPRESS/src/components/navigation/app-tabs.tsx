import { NativeTabs } from 'expo-router/native-tabs';

import { APP_TABS } from '@/constants/tabs';
import { Palette } from '@/constants/theme';

/** Barra de pestañas nativa (iOS / Android). */
export default function AppTabs() {
  return (
    <NativeTabs
      backgroundColor={Palette.primary}
      indicatorColor={Palette.primaryDark}
      labelStyle={{
        color: Palette.white,
        selected: { color: Palette.white },
      }}
    >
      {APP_TABS.map((tab) => (
        <NativeTabs.Trigger key={tab.name} name={tab.name}>
          <NativeTabs.Trigger.Label>{tab.label}</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon src={tab.icon} renderingMode="template" />
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
