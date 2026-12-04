import { TabList, TabSlot, TabTrigger, Tabs } from 'expo-router/ui';

import { APP_TABS } from '@/constants/tabs';
import { useAppData } from '@/features/app-data/app-data-provider';

import { CustomTabList } from './custom-tab-list.web';
import { TabButton } from './tab-button.web';

/** Barra de pestañas para web. */
export default function AppTabs() {
  const { activeOrderCount } = useAppData();

  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />

      <TabList asChild>
        <CustomTabList>
          {APP_TABS.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href} asChild>
              <TabButton>
                {tab.showsOrderCount && activeOrderCount > 0
                  ? `${tab.label} (${activeOrderCount})`
                  : tab.label}
              </TabButton>
            </TabTrigger>
          ))}
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}
