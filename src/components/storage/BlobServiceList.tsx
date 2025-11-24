import { ResourceListView } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { useParams } from 'react-router';
import { StorageAccountsBlobServices } from '../../resources/StorageAccount';
import StatusLabel from '../common/StatusLabel';

interface Props {
  ownerName?: string;
  namespace?: string;
}

export const BlobServicesList: FC<Props> = ({ ownerName, namespace }) => {
  const params = useParams<{ name: string; namespace: string }>();
  const effectiveOwnerName = ownerName ?? params.name;
  const effectiveNamespace = namespace ?? params.namespace;

  return (
    <ResourceListView
      title="Blob Services"
      resourceClass={StorageAccountsBlobServices}
      filterFunction={c =>
        c.getNamespace() === effectiveNamespace && c.ownerName === effectiveOwnerName
      }
      columns={[
        'name',
        'namespace',
        {
          id: 'parent',
          label: 'Storage Account',
          render: (item: StorageAccountsBlobServices) =>
            item.metadata.ownerReferences.map(or => or.name).join(', '),
        } as any,
        {
          id: 'status',
          label: 'Status',
          render: (item: StorageAccountsBlobServices) => <StatusLabel item={item} />,
        } as any,
        'age',
      ]}
    />
  );
};
