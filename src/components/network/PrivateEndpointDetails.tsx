import { DetailsGrid } from '@kinvolk/headlamp-plugin/lib/CommonComponents';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { PrivateEndpoint } from '../../resources/Network';

export const PrivateEndpointDetails: FC = () => {
  const { name, namespace } = useParams<{ name: string; namespace: string }>();
  const { t } = useTranslation('glossary');

  return (
    <DetailsGrid
      resourceType={PrivateEndpoint}
      name={name!}
      withEvents
      namespace={namespace}
      extraInfo={item => [
        {
          name: 'Azure Name',
          value: item.jsonData.spec.azureName,
        },
        {
          name: t('Location'),
          value: item.jsonData.spec.location,
        },
        {
          name: t('Private Link Service Connections'),
          value: item.jsonData.spec.privateLinkServiceConnections
            ?.map((conn: any) => conn.name)
            .join(', '),
        },
        {
          name: t('Subnet ARM ID'),
          value: item.jsonData.spec.subnet?.reference?.armId,
        },
        {
          name: t('Owner ARM ID'),
          value: item.jsonData.spec.owner?.armId,
        },
      ]}
    />
  );
};
