import {
  ResourceListView,
  ResourceTableColumn,
} from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { KeyVault } from '../../resources/KeyVault';
import StatusLabel from '../common/StatusLabel';

export const VaultList: FC = () => {
  return (
    <ResourceListView
      title="Azure Key Vaults"
      resourceClass={KeyVault}
      columns={[
        'name',
        'namespace',
        {
          id: 'status',
          label: 'Status',
          render: (item: KeyVault) => <StatusLabel item={item} />,
        } as ResourceTableColumn<KeyVault>,
        'age',
      ]}
    ></ResourceListView>
  );
};
