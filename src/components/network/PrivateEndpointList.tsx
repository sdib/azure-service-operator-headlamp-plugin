import { ResourceListView } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { PrivateEndpoint } from '../../resources/Network';
import StatusLabel from '../common/StatusLabel';

export const PrivateEndpointList: FC = () => {
  return (
    <ResourceListView
      title="Azure Private Endpoints"
      resourceClass={PrivateEndpoint}
      columns={[
        'name',
        'namespace',
        {
          id: 'status',
          label: 'Status',
          render: (item: PrivateEndpoint) => <StatusLabel item={item} />,
        } as any,
        'age',
      ]}
    ></ResourceListView>
  );
};
