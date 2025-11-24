import { DetailsGrid } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { useParams } from 'react-router';
import { StorageAccountsBlobServicesContainer } from '../../resources/StorageAccount';

interface Props {
  name?: string;
  namespace?: string;
}

export const BlobContainerDetails: FC<Props> = ({ name, namespace }) => {
  const params = useParams<{ name: string; namespace: string }>();
  const effectiveNamespace = namespace ?? params.namespace;
  const effectiveName = name ?? params.name;

  return (
    <DetailsGrid
      resourceType={StorageAccountsBlobServicesContainer}
      name={effectiveName}
      namespace={effectiveNamespace}
      withEvents
    />
  );
};
