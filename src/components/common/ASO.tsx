import { Box, Link } from '@mui/material';
import { FC } from 'react';

export const ASO404: FC<Readonly<{ message?: string; docs?: string }>> = props => {
  const { message, docs } = props;

  return (
    <Box
      sx={{
        padding: '1rem',
        alignItems: 'center',
        margin: '2rem auto',
        maxWidth: '600px',
      }}
    >
      <h1>{message ?? 'Azure Service Operator is not installed in this cluster.'}</h1>
      <p>
        Follow the{' '}
        <Link
          target="_blank"
          href={docs ?? 'https://azure.github.io/azure-service-operator/#installation'}
        >
          installation guide
        </Link>{' '}
        to install Azure Service Operator on your cluster
      </p>
    </Box>
  );
};
