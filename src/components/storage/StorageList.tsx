import { ResourceListView } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { StorageAccount } from '../../resources/StorageAccount';
import StatusLabel from '../common/StatusLabel';

export const StorageList: FC = () => {
  return (
    <ResourceListView
      title="Azure Storage Accounts"
      resourceClass={StorageAccount}
      columns={[
        'name',
        'namespace',
        {
          id: 'status',
          label: 'Status',
          render: (item: StorageAccount) => <StatusLabel item={item} />,
        } as any,
        'age',
      ]}
    ></ResourceListView>
  );
};
