import { NativeTabs } from 'expo-router/native-tabs';

import { APP_TABS } from '@/constants/tabs';
import { Palette } from '@/constants/theme';
import { useAppData } from '@/features/app-data/app-data-provider';

/** Barra de pestañas nativa (iOS / Android). */
export default function AppTabs() {
  const { activeOrderCount } = useAppData();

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
          <NativeTabs.Trigger.Icon sf={tab.sf} md={tab.md} />
          {tab.showsOrderCount && activeOrderCount > 0 && (
            <NativeTabs.Trigger.Badge>
              {activeOrderCount > 99 ? '99+' : String(activeOrderCount)}
            </NativeTabs.Trigger.Badge>
          )}
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
