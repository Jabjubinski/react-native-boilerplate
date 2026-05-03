import React, { useState } from 'react';
import {
  Badge,
  Banner,
  BottomNav,
  Button,
  Card,
  Checkbox,
  DateField,
  Divider,
  Header,
  Inline,
  ListItem,
  MenuList,
  Screen,
  SearchBar,
  Section,
  SegmentedControl,
  SidebarLayout,
  SliderField,
  Stack,
  TextField,
  ThemeProvider,
  ToggleField
} from '../src';

export function AppLayoutExample() {
  const [active, setActive] = useState('dashboard');
  const [tab, setTab] = useState('overview');
  const [query, setQuery] = useState('');
  const [date, setDate] = useState<Date | null>(null);
  const [enabled, setEnabled] = useState(true);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(40);

  return (
    <ThemeProvider>
      <SidebarLayout
        title="Workspace"
        activeKey={active}
        onChange={setActive}
        items={[
          { key: 'dashboard', label: 'Dashboard', badge: '4' },
          { key: 'projects', label: 'Projects' },
          { key: 'settings', label: 'Settings' }
        ]}
      >
        <Header
          title="Dashboard"
          subtitle="Reusable screen scaffold"
          rightActions={<Button label="Create" onPress={() => undefined} />}
          elevated
        />
        <Screen scroll keyboardAware>
          <Stack gap="xl">
            <Banner title="System ready" message="All controls below are reusable, typed components." tone="success" />
            <Section
              title="Filters"
              subtitle="Inputs, dates, sliders, toggles, and segmented modes."
              action={<Badge label="Editable" tone="primary" />}
            >
              <Stack>
                <SearchBar value={query} onChangeText={setQuery} onClear={() => setQuery('')} />
                <Inline wrap>
                  <TextField label="Name" placeholder="Project name" style={{ flexBasis: 220, flexGrow: 1 }} />
                  <DateField label="Due date" value={date} onChange={setDate} style={{ flexBasis: 220, flexGrow: 1 }} />
                </Inline>
                <SegmentedControl
                  value={tab}
                  onChange={setTab}
                  options={[
                    { label: 'Overview', value: 'overview' },
                    { label: 'Activity', value: 'activity' },
                    { label: 'Billing', value: 'billing' }
                  ]}
                />
                <SliderField label="Confidence" value={score} onChange={setScore} formatValue={(value) => `${value}%`} />
                <ToggleField label="Notifications" value={enabled} onChange={setEnabled} />
                <Checkbox label="Include archived records" checked={checked} onChange={setChecked} />
              </Stack>
            </Section>
            <Section title="Content">
              <Inline wrap>
                {[1, 2, 3].map((item) => (
                  <Card key={item} variant="outlined" style={{ flexBasis: 220, flexGrow: 1 }}>
                    <Stack>
                      <Badge label={`Item ${item}`} />
                      <Divider />
                      <Button label="Open" variant="secondary" onPress={() => undefined} />
                    </Stack>
                  </Card>
                ))}
              </Inline>
            </Section>
            <Section title="Menus">
              <MenuList
                selectedKey={active}
                onChange={setActive}
                items={[
                  { key: 'dashboard', label: 'Dashboard', description: 'Overview and reporting' },
                  { key: 'projects', label: 'Projects', description: 'Reusable list and detail screens' },
                  { key: 'settings', label: 'Settings', description: 'Preferences and access' }
                ]}
              />
              <ListItem
                title="Reusable row"
                subtitle="Use this for settings, records, notifications, and detail rows."
                trailing={<Badge label="New" tone="info" />}
              />
            </Section>
          </Stack>
        </Screen>
        <BottomNav
          activeKey={active}
          onChange={setActive}
          items={[
            { key: 'dashboard', label: 'Home' },
            { key: 'projects', label: 'Work' },
            { key: 'settings', label: 'Settings' }
          ]}
        />
      </SidebarLayout>
    </ThemeProvider>
  );
}
