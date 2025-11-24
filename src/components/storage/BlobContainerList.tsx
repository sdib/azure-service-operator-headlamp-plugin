import { ResourceListView } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { useParams } from 'react-router';
import { StorageAccountsBlobServicesContainer } from '../../resources/StorageAccount';
import StatusLabel from '../common/StatusLabel';

interface Props {
  ownerName?: string;
  namespace?: string;
}

export const BlobContainers: FC<Props> = ({ ownerName, namespace }) => {
  const params = useParams<{ name: string; namespace: string }>();
  const effectiveOwnerName = ownerName ?? params.name;
  const effectiveNamespace = namespace ?? params.namespace;

  return (
    <ResourceListView
      title="Blob Containers"
      resourceClass={StorageAccountsBlobServicesContainer}
      filterFunction={c =>
        c.getNamespace() === effectiveNamespace && c.ownerName === effectiveOwnerName
      }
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
