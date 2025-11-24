import { Icon } from '@iconify/react';
import { registerKindIcon } from '@kinvolk/headlamp-plugin/lib';
import { useMemo } from 'react';
import {
  StorageAccount,
  StorageAccountsBlobServices,
  StorageAccountsBlobServicesContainer,
} from '../../resources/StorageAccount';
import { BlobContainerDetails } from './BlobContainerDetails';
import { BlobServiceDetails } from './BlobServiceDetails';
import { StorageDetails } from './StorageDetails';

registerKindIcon('StorageAccount', {
  icon: <Icon icon="aso-icons:storage" width="1rem" height="1rem" />,
  color: '#0078d7',
});
registerKindIcon('StorageAccountsBlobServicesContainer', {
  icon: <Icon icon="mdi:folder" width="2rem" height="2rem" />,
  color: '#0078d7',
});
registerKindIcon('StorageAccountsBlobService', {
  icon: <Icon icon="mdi:storage" width="2rem" height="2rem" />,
  color: '#0078d7',
});

export const makeKubeToKubeEdge = (from: any, to: any): any => ({
  id: `${from.metadata.uid}-${to.metadata.uid}`,
  source: from.metadata.uid,
  target: to.metadata.uid,
});

export const storageBlobContainerSource = {
  id: 'aso.storageblobcontainer',
  label: 'Storage Blob Container',
  icon: <Icon icon="mdi:folder" />,
  useData() {
    const [storageBlobContainers] = StorageAccountsBlobServicesContainer.useList();
    return useMemo(() => {
      if (storageBlobContainers === null) {
        return null;
      }
      const nodes = storageBlobContainers.map(container => ({
        id: container.metadata.uid,
        kubeObject: container,
        detailsComponent: () => (
          <BlobContainerDetails
            name={container.metadata.name}
            namespace={container.metadata.namespace}
          />
        ),
      }));

      const edges = []; // no edges in this source

      return { nodes, edges };
    }, [storageBlobContainers]);
  },
};

export const storageBlobServiceSource = {
  id: 'aso.storageblobservice',
  label: 'Storage Blob Service',
  icon: <Icon icon="mdi:storage" />,
  useData() {
    const [storageBlobServices] = StorageAccountsBlobServices.useList();
    const [storageBlobContainers] = StorageAccountsBlobServicesContainer.useList();

    return useMemo(() => {
      if (storageBlobServices === null) {
        return null;
      }
      const nodes = storageBlobServices.map(service => ({
        id: service.metadata.uid,
        kubeObject: service,
        detailsComponent: () => (
          <BlobServiceDetails name={service.metadata.name} namespace={service.metadata.namespace} />
        ),
      }));

      const edges = [];
      storageBlobServices.forEach(service => {
        const relatedBlobContainers =
          storageBlobContainers?.filter(o =>
            o.jsonData.metadata.ownerReferences?.some(ref => ref.uid === service.metadata.uid)
          ) || [];

        relatedBlobContainers.forEach(container => {
          edges.push(makeKubeToKubeEdge(service, container));
        });
      });

      return { nodes, edges };
    }, [storageBlobServices, storageBlobContainers]);
  },
};

export const storageSource = {
  id: 'aso.storage',
  label: 'Storage Account',
  icon: <Icon icon="aso-icons:storage" />,
  useData() {
    const [storageAccounts] = StorageAccount.useList();
    const [storageBlobServices] = StorageAccountsBlobServices.useList();

    return useMemo(() => {
      if (storageAccounts === null) {
        return null;
      }
      const nodes = storageAccounts.map(account => ({
        id: account.metadata.uid,
        kubeObject: account,
        detailsComponent: () => (
          <StorageDetails name={account.metadata.name} namespace={account.metadata.namespace} />
        ),
      }));

      const edges = [];

      storageAccounts.forEach(account => {
        const relatedBlobServices =
          storageBlobServices?.filter(o =>
            o.jsonData.metadata.ownerReferences?.some(ref => ref.uid === account.metadata.uid)
          ) || [];

        relatedBlobServices.forEach(blobService => {
          edges.push(makeKubeToKubeEdge(account, blobService));
        });
      });

      return { edges, nodes };
    }, [storageAccounts, storageBlobServices]);
  },
};
