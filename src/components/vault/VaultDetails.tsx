import { DetailsGrid } from '@kinvolk/headlamp-plugin/lib/CommonComponents';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { KeyVault } from '../../resources/KeyVault';

interface Props {
  name?: string;
  namespace?: string;
}

const VaultDetails: FC<Props> = ({ name, namespace }) => {
  let vaultName = name;
  let vaultNamespace = namespace;
  if (!vaultName || !vaultNamespace) {
    const params = useParams<{ namespace: string; name: string }>();
    vaultName = params.name;
    vaultNamespace = params.namespace;
  }
  const { t } = useTranslation('glossary');
  return (
    <DetailsGrid
      resourceType={KeyVault}
      name={vaultName}
      withEvents
      namespace={vaultNamespace}
      extraInfo={(item: KeyVault) => [
        {
          name: t('Azure Name'),
          value: item.jsonData.spec.azureName,
        },
        {
          name: t('Location'),
          value: item.jsonData.spec.location,
        },
        {
          name: t('Tenant ID'),
          value: item.jsonData.spec.properties?.tenantId,
        },
        {
          name: t('SKU Name'),
          value: item.jsonData.spec.properties?.sku?.name,
        },
        {
          name: t('RBAC Authorization Enabled'),
          value: item.jsonData.spec.properties?.enableRbacAuthorization ? t('Yes') : t('No'),
        },
        {
          name: t('Create Mode'),
          value: item.jsonData.spec.properties?.createMode,
        },
        {
          name: t('Network ACLs Bypass'),
          value: item.jsonData.spec.properties?.networkAcls?.bypass,
        },
        {
          name: t('Network ACLs Default Action'),
          value: item.jsonData.spec.properties?.networkAcls?.defaultAction,
        },
        {
          name: t('SKU Family'),
          value: item.jsonData.spec.properties?.sku?.family,
        },
      ]}
    />
  );
};

export default VaultDetails;
