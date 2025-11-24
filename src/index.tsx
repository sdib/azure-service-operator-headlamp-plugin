import { addIcon } from '@iconify/react';
import {
  registerMapSource,
  registerRoute,
  registerSidebarEntry,
} from '@kinvolk/headlamp-plugin/lib';
import { AuthorizationOverview } from './components/authorization/AuthorizationOverview';
import { RoleAssignmentDetails } from './components/authorization/RoleAssignmentDetails';
import { RoleAssignmentList } from './components/authorization/RoleAssignmentList';
import { PrivateEndpointDetails } from './components/network/PrivateEndpointDetails';
import { PrivateEndpointList } from './components/network/PrivateEndpointList';
import AsoOverview from './components/Overview';
import { BlobContainerDetails } from './components/storage/BlobContainerDetails';
import { BlobServiceDetails } from './components/storage/BlobServiceDetails';
import { StorageDetails } from './components/storage/StorageDetails';
import { StorageList } from './components/storage/StorageList';
import VaultDetails from './components/vault/VaultDetails';
import { VaultList } from './components/vault/VaultList';
import { asoSource } from './mapView';

addIcon('aso-icons:aso', {
  body: '<path fill="currentColor" d="M55.6 19.5c.4.9 2 2.3 3.6 3.1s2.6 2 2.2 2.5c-.4.6-8.5 4.9-18 9.4-9.6 4.6-17.4 8.6-17.4 8.8 0 .3-1.8 8.4-4 18.1-2.2 9.6-4 18.8-4 20.4s1.2 4.2 2.9 6.2l2.8 3.4-3.5 3.3C18 96.8 15.7 98 13.9 98c-6.7 0-12.1 8.9-10 16.2 1.5 4.8 2.6 4.2 2.3-1.1-.4-5.4 3.6-10.1 8.5-10.1 4.5 0 9.3 4.5 9.3 8.8 0 3.2-3.3 8.2-5.5 8.2-.7 0-1.8.7-2.5 1.5-1.1 1.3-.8 1.5 1.9 1.5 2.2 0 4.3-1 6.9-3.4 3.3-3 3.7-4 3.7-8.3 0-2.6-.3-5.7-.8-6.9-.4-1.2-.2-2.7.6-3.8 1.2-1.6 1.9-1.1 7.6 5.9 3.5 4.2 7.5 8.1 8.8 8.6s10.7.9 20.8.9c21 0 20.1.3 28.5-10.5 3.8-4.9 4.5-5.4 5.8-4.2 1.1 1.1 1.1 1.9.3 3.5-1.6 3-1.3 9 .5 12.2 1.9 3.2 6.3 6 9.3 6 2.8 0 2.7-1.8-.3-3-6-2.2-7.3-9.4-2.7-14.1 4-4 8.2-3.9 12.3.1 2.7 2.7 3 3.6 2.5 7-.7 5.3.9 6.1 2.4 1.2 2.2-7.4-3.4-16.2-10.3-16.2-2.1 0-3.9-1-5.9-3.2l-3-3.1 2.4-2.6c5-5.4 5-5.5.3-25.6-2.4-10.3-5.1-19.4-5.9-20.2-.7-.8-8.8-4.9-17.8-9.2s-16.5-8.4-16.7-9.2c-.1-.8 1.1-2.2 2.8-3.1 1.6-.9 3-2.2 3-2.8s-1.2-.2-2.6.9c-3.5 2.7-9.3 2.7-12.8 0-2-1.6-2.5-1.7-2-.4m32.3 31.1c1.9 2.4 2.1 4 2.1 15.7C90 85 91.5 84 64.6 84 37.5 84 39 85.1 39 66.1 39 46.9 37.4 48 64.6 48h21.3z"/><path d="M50.6 57.6c-2 1.9-2.2 14.4-.4 16.2.7.7 2.7 1.2 4.5 1.2 4.2 0 5.3-2.1 5.3-9.9 0-5.1-.3-6.2-2.2-7.5-2.9-2-5.2-2-7.2 0m20.6 0C69.3 58.9 69 60 69 65.1c0 7.8 1.1 9.9 5.3 9.9 4.8 0 5.7-1.5 5.7-9.1 0-9.2-3.2-12.3-8.8-8.3"/>',
  width: 128,
  height: 128,
});
addIcon('aso-icons:storageBlobContainer', {
  body: '<path d="M95.935 17.181V10.19l-56.954-.006a.76.76 0 0 1-.75-.767l-.146-3.161C37.843 2.531 35.293 0 31.841 0H8.335a6.25 6.25 0 0 0-6.25 6.25v85.298m10.557-.9c-1.25 4.071-4.629 8.625-8.117 9.154l91.49.021c3.452 0 4.84-.917 6.25-6.25s14.583-65.952 14.583-65.952c0-1.151-.933-2.083-2.083-2.083H29.181c-1.15 0-2.083.933-2.083 2.083L12.644 90.648z" fill="currentColor" stroke-width="4.167"/>',
  width: 95,
  height: 80,
});
addIcon('aso-icons:vault', {
  body: '<path d="M70 44.248c0-11.703-5.469-21.964-13.75-28.537v1.122c0 3.527-.938 6.894-2.344 9.779a26.44 26.44 0 0 1 6.563 17.475c0 14.43-11.406 26.133-25.469 26.133S9.531 58.517 9.531 44.088c0-7.215 2.813-13.627 7.344-18.437-1.25-2.725-2.031-5.771-2.031-8.978 0-.641 0-1.443.156-2.084C5.938 21.002 0 31.904 0 44.088 0 63.968 15.625 80 35 80s35-15.872 35-35.752zM35.469 0c-8.906 0-16.094 7.375-16.094 16.513 0 7.535 4.844 13.788 11.563 15.872v16.353h-7.5v8.337h7.5v6.092h8.906V32.385c6.719-1.924 11.563-8.337 11.563-15.872C51.563 7.375 44.375 0 35.469 0zm0 8.657c4.219 0 7.656 3.527 7.656 7.856s-3.438 7.856-7.656 7.856-7.656-3.527-7.656-7.856 3.438-7.856 7.656-7.856z" fill="currentColor" stroke="none"/>',
  width: 71,
  height: 81,
});

addIcon('aso-icons:storage', {
  body: '<path d="M86.58 0H3.24C1.44 0 0 1.778 0 3.556v10.667h90V3.556C90 1.778 88.56 0 86.58 0zM0 76.622C0 78.4 1.44 80 3.24 80h83.34c1.8 0 3.42-1.422 3.42-3.378V17.778H0v58.844zm7.2-51.733h75.6v12.444H7.2V24.889zm0 17.778h75.6v12.444H7.2V42.667zm0 17.778h75.6v12.445H7.2V60.444z" fill="currentColor" stroke="none"/>',
  width: 90,
  height: 80,
});

registerMapSource(asoSource);

registerSidebarEntry({
  parent: null,
  name: 'aso',
  label: 'ASO',
  url: '/aso/overview',
  icon: 'aso-icons:aso',
});

registerSidebarEntry({
  name: 'aso.overview',
  label: 'Overview',
  url: '/aso/overview',
  parent: 'aso',
});

registerRoute({
  path: '/aso/overview',
  component: () => <AsoOverview />,
  sidebar: 'aso.overview',
  name: 'aso.overview',
  exact: true,
});

registerSidebarEntry({
  name: 'aso.vaults',
  label: 'Vaults',
  subtitle: 'Manage Azure Key Vaults',
  url: '/aso/vaults',
  icon: 'aso-icons:vault',
  parent: 'aso',
});

registerRoute({
  path: '/aso/vaults',
  component: () => <VaultList />,
  sidebar: 'aso.vaults',
  exact: true,
  name: 'aso.vaults',
});

registerRoute({
  path: '/aso/vaults/:namespace/:name',
  component: () => <VaultDetails />,
  sidebar: 'aso.vaults',
  exact: true,
  name: 'aso.vaults.details',
});

registerSidebarEntry({
  name: 'aso.storageaccounts',
  label: 'Storage Accounts',
  subtitle: 'Manage Azure Storage Accounts',
  url: '/aso/storageaccounts',
  parent: 'aso',
  icon: 'aso-icons:storage',
});

registerRoute({
  path: '/aso/storageaccounts',
  component: () => <StorageList />,
  sidebar: 'aso.storageaccounts',
  exact: true,
  name: 'aso.storageaccounts',
});

registerRoute({
  path: '/aso/storageaccounts/:namespace/:name',
  component: () => <StorageDetails />,
  sidebar: 'aso.storageaccounts',
  exact: true,
  name: 'aso.storageaccounts.details',
});

registerRoute({
  path: '/aso/storageaccounts/:namespace/storageaccountsblobservices/:name',
  sidebar: 'aso.storageaccounts',
  component: () => <BlobServiceDetails />,
  exact: true,
  name: 'aso.storageaccountsblobservices.details',
});

registerRoute({
  path: '/aso/storageaccounts/:namespace/storageaccountsblobservicescontainers/:name',
  sidebar: 'aso.storageaccounts',
  component: () => <BlobContainerDetails />,
  exact: true,
  name: 'aso.storageaccountsblobservicescontainers.details',
});

registerSidebarEntry({
  name: 'aso.privateendpoints',
  label: 'Private Endpoints',
  subtitle: 'Manage Azure Private Endpoints',
  url: '/aso/privateendpoints',
  parent: 'aso',
});

registerRoute({
  path: '/aso/privateendpoints',
  component: () => <PrivateEndpointList />,
  sidebar: 'aso.privateendpoints',
  exact: true,
  name: 'aso.privateendpoints',
});

registerRoute({
  path: '/aso/privateendpoints/:namespace/:name',
  component: () => <PrivateEndpointDetails />,
  sidebar: 'aso.privateendpoints',
  exact: true,
  name: 'aso.privateendpoints.details',
});

registerSidebarEntry({
  name: 'aso.authorization',
  label: 'Authorization',
  subtitle: 'Manage Azure Role Assignments',
  url: '/aso/authorization',
  parent: 'aso',
});

registerRoute({
  path: '/aso/authorization',
  component: () => <AuthorizationOverview />,
  sidebar: 'aso.authorization',
  exact: true,
  name: 'aso.authorization',
});

registerRoute({
  path: '/aso/roleassignments',
  component: () => <RoleAssignmentList />,
  sidebar: 'aso.authorization',
  exact: true,
  name: 'aso.roleassignments',
});

registerRoute({
  path: '/aso/roleassignments/:namespace/:name',
  component: () => <RoleAssignmentDetails />,
  sidebar: 'aso.authorization',
  exact: true,
  name: 'aso.roleassignments.details',
});
