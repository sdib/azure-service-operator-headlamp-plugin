import { FC } from 'react';
import { RoleAssignmentList } from './RoleAssignmentList';

export const AuthorizationOverview: FC = () => {
  return (
    <>
      <div>Authorization Overview Component</div>
      <RoleAssignmentList />
    </>
  );
};
