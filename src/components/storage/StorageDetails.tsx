import { DetailsGrid } from '@kinvolk/headlamp-plugin/lib/CommonComponents';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { StorageAccount } from '../../resources/StorageAccount';
import { BlobServicesList } from './BlobServiceList';

interface Props {
  name?: string;
  namespace?: string;
}

export const StorageDetails: FC<Props> = ({ name, namespace }) => {
  let storageName = name;
  let storageNamespace = namespace;

  if (!storageName || !storageNamespace) {
    const params = useParams<{ name: string; namespace: string }>();
    storageName = params.name;
    storageNamespace = params.namespace;
  }
  const { t } = useTranslation('glossary');

  return (
    <>
      <DetailsGrid
        resourceType={StorageAccount}
        name={storageName!}
        withEvents
        namespace={storageNamespace}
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
            name: t('SKU Name'),
            value: item.jsonData.spec.sku?.name,
          },
          {
            name: t('Kind'),
            value: item.jsonData.spec.kind,
          },
          {
            name: t('Access Tier'),
            value: item.jsonData.spec.accessTier,
          },
          {
            name: t('Minimum TLS Version'),
            value: item.jsonData.spec.minimumTlsVersion,
          },
          {
            name: t('Supports HTTPS Traffic Only'),
            value: item.jsonData.spec.supportsHttpsTrafficOnly ? t('Yes') : t('No'),
          },
          {
            name: t('Allow Blob Public Access'),
            value: item.jsonData.spec.allowBlobPublicAccess ? t('Yes') : t('No'),
          },
          {
            name: t('Allow Shared Key Access'),
            value: item.jsonData.spec.allowSharedKeyAccess ? t('Yes') : t('No'),
          },
          {
            name: t('Owner ARM ID'),
            value: item.jsonData.spec.owner?.armId,
          },
        ]}
        extraSections={item => [
          <>
            {item && item.metadata && (
              <BlobServicesList namespace={storageNamespace} ownerName={storageName} />
            )}
          </>,
        ]}
      ></DetailsGrid>
    </>
  );
};
