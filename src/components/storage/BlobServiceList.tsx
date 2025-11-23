import { ResourceListView } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { useParams } from 'react-router';
import { StorageAccountsBlobServices } from '../../resources/StorageAccount';
import StatusLabel from '../common/StatusLabel';

export const BlobServicesList: FC = () => {
  const { name, namespace } = useParams<{ name: string; namespace: string }>();
  return (
    <ResourceListView
      title="Blob Services"
      resourceClass={StorageAccountsBlobServices}
      filterFunction={c => c.getNamespace() === namespace && c.ownerName === name}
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
