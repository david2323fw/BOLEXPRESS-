import { TabList, TabSlot, TabTrigger, Tabs } from 'expo-router/ui';

import { APP_TABS } from '@/constants/tabs';

import { CustomTabList } from './custom-tab-list.web';
import { TabButton } from './tab-button.web';

/** Barra de pestañas para web. */
export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />

      <TabList asChild>
        <CustomTabList>
          {APP_TABS.map((tab) => (
            <TabTrigger key={tab.name} name={tab.name} href={tab.href} asChild>
              <TabButton>{tab.label}</TabButton>
            </TabTrigger>
          ))}
        </CustomTabList>
      </TabList>
    </Tabs>
  );
}
