import { DetailsGrid } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { useParams } from 'react-router';
import { StorageAccountsBlobServicesContainer } from '../../resources/StorageAccount';

export const BlobContainerDetails: FC = () => {
  const { namespace, name } = useParams<{
    name: string;
    namespace: string;
  }>();

  return (
    <DetailsGrid
      resourceType={StorageAccountsBlobServicesContainer}
      name={name}
      namespace={namespace}
      withEvents
    />
  );
};
