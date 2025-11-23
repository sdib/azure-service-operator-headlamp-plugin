import { DetailsGrid } from '@kinvolk/headlamp-plugin/lib/CommonComponents';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router';
import { RoleAssignment } from '../../resources/Authorization';
export const RoleAssignmentDetails: FC = () => {
  const { name, namespace } = useParams<{ name: string; namespace: string }>();
  const { t } = useTranslation('glossary');
  return (
    <DetailsGrid
      resourceType={RoleAssignment}
      withEvents
      namespace={namespace}
      name={name}
      extraInfo={item => [
        {
          name: 'Azure Name',
          value: item.jsonData.spec.azureName,
        },
        {
          name: 'Principal ID',
          value: item.jsonData.spec.principalId,
        },
        {
          name: 'Principal Type',
          value: item.jsonData.spec.principalType || t('Not Specified'),
        },
        {
          name: 'Role Definition Reference',
          value: item.jsonData.spec.roleDefinitionReference.armId,
        },
        {
          name: 'Scope',
          value:
            item.jsonData.spec.owner?.armId ||
            `${item.jsonData.spec.owner?.kind} - ${item.jsonData.spec.owner?.name}`,
        },
        {
          name: 'Description',
          value: item.jsonData.spec.description || t('Not Specified'),
        },
      ]}
    />
  );
};
