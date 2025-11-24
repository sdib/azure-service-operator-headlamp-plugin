import { DetailsGrid } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { useParams } from 'react-router';
import { StorageAccountsBlobServices } from '../../resources/StorageAccount';
import { BlobContainers } from './BlobContainerList';

interface Props {
  name?: string;
  namespace?: string;
}

export const BlobServiceDetails: FC<Props> = ({ name, namespace }) => {
  const params = useParams<{ name: string; namespace: string }>();
  const effectiveName = name ?? params.name;
  const effectiveNamespace = namespace ?? params.namespace;

  return (
    <DetailsGrid
      resourceType={StorageAccountsBlobServices}
      name={effectiveName}
      namespace={effectiveNamespace}
      withEvents
      extraSections={item => [
        <>
          {item && item.metadata && (
            <BlobContainers ownerName={item.metadata.name} namespace={item.metadata.namespace} />
          )}
        </>,
      ]}
    />
  );
};
