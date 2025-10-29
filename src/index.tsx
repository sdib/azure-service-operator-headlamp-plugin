import { registerRoute, registerSidebarEntry } from '@kinvolk/headlamp-plugin/lib';
import AsoOverview from './components/Overview';

registerSidebarEntry({
  name: 'aso',
  label: 'Azure Service Operator',
  icon: 'ASO',
  subtitle: 'Manage Azure resources',
  url: '/aso/overview',
});

registerRoute({
  path: '/aso/overview',
  component: () => <AsoOverview />,
  sidebar: 'aso',
  exact: true,
});

registerSidebarEntry({
  name: 'aso-vaults',
  label: 'Vaults',
  icon: 'ASO',
  subtitle: 'Manage Azure Key Vaults',
  url: '/aso/vaults',
  parent: 'aso',
});
