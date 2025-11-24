import { Icon } from '@iconify/react';
import {
  storageBlobContainerSource,
  storageBlobServiceSource,
  storageSource,
} from './components/storage/StorageSource';
import { vaultSource } from './components/vault/VaultSource';

export const asoSource = {
  id: 'aso',
  label: 'ASO',
  sources: [vaultSource, storageSource, storageBlobServiceSource, storageBlobContainerSource],
  icon: <Icon icon="aso-icons:aso" />,
};
