import { ResourceListView } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { useParams } from 'react-router';
import { StorageAccountsBlobServicesContainer } from '../../resources/StorageAccount';
import StatusLabel from '../common/StatusLabel';

export const BlobContainers: FC = () => {
  const { name: ownerName, namespace } = useParams<{ name: string; namespace: string }>();

  return (
    <ResourceListView
      title="Blob Containers"
      resourceClass={StorageAccountsBlobServicesContainer}
      filterFunction={c => c.getNamespace() === namespace && c.ownerName === ownerName}
      columns={[
        'name',
        'namespace',
        {
          id: 'parent',
          label: 'Storage Account Blob Service',
          render: (item: StorageAccountsBlobServicesContainer) =>
            item.metadata.ownerReferences.map(or => or.name).join(', '),
        },
        {
          id: 'status',
          label: 'Status',
          render: (item: StorageAccountsBlobServicesContainer) => <StatusLabel item={item} />,
        } as any,
        'age',
      ]}
    />
  );
};
