import { Icon } from '@iconify/react';
import { registerKindIcon } from '@kinvolk/headlamp-plugin/lib';
import { useMemo } from 'react';
import { KeyVault } from '../../resources/KeyVault';
import VaultDetails from './VaultDetails';

registerKindIcon('Vault', { icon: <Icon icon="aso-icons:vault" />, color: '#0078d7' });

// GraphSource not exported from Headlamp yet
// https://github.com/kubernetes-sigs/headlamp/blob/main/frontend/src/components/resourceMap/graph/graphModel.tsx#L88
export const vaultSource = {
  id: 'aso.vault',
  label: 'Key Vault',
  icon: <Icon icon="aso-icons:vault" />,
  /**
   * useData is a hook that will be called to load nodes and edges for your source
   * You can use hooks here that Headlamp provides to load Kubernetes resources
   * this hook should return an object with nodes and edges or `null` if it's loading
   * it's important that return object is not recreated every time, so useMemo is required
   */
  useData() {
    const [vaults] = KeyVault.useList();

    return useMemo(() => {
      if (vaults === null) {
        return null;
      }
      const nodes = vaults.map(vault => ({
        id: vault.metadata.name,
        kubeObject: vault,
        detailsComponent: () => (
          <VaultDetails name={vault.metadata.name} namespace={vault.metadata.namespace} />
        ),
      }));

      const edges = []; // no edges in this source

      return { edges, nodes };
    }, [vaults]);
  },
};
