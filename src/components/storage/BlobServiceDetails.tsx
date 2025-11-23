import { DetailsGrid } from '@kinvolk/headlamp-plugin/lib/components/common';
import { FC } from 'react';
import { useParams } from 'react-router';
import { StorageAccountsBlobServices } from '../../resources/StorageAccount';
import { BlobContainers } from './BlobContainerList';

export const BlobServiceDetails: FC = () => {
  const { namespace, name } = useParams<{
    name: string;
    namespace: string;
  }>();

  return (
    <DetailsGrid
      resourceType={StorageAccountsBlobServices}
      name={name}
      namespace={namespace}
      withEvents
      extraSections={item => [<>{item && item.metadata && <BlobContainers />}</>]}
    />
  );
};
