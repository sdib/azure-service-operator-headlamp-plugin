import { ResourceListView } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { RoleAssignment } from '../../resources/Authorization';
import StatusLabel from '../common/StatusLabel';

export const RoleAssignmentList: FC = () => {
  return (
    <ResourceListView
      title="Role Assignments"
      resourceClass={RoleAssignment}
      columns={[
        'name',
        'namespace',
        {
          id: 'parent',
          label: 'Owner',
          render: (item: RoleAssignment) =>
            item.metadata.ownerReferences.map(or => or.name).join(', '),
        } as any,
        {
          id: 'status',
          label: 'Status',
          render: (item: RoleAssignment) => <StatusLabel item={item} />,
        } as any,
        'age',
      ]}
    />
  );
};
