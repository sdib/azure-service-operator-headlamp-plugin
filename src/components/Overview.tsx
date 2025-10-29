import { FC } from 'react';
import { KeyVault } from '../resources/KeyVault';

const AsoOverview: FC = () => {
  const [vaults] = KeyVault.useList();
  return (
    <div>
      <h2>Azure Key Vaults</h2>
      <p>Total Vaults: {vaults?.length ?? 0}</p>
      <div>
        <h2>Vault Details</h2>
        {vaults?.map(vault => (
          <div key={vault.getName()}>
            <h3>{vault.getName()}</h3>
            <p>Namespace: {vault.getNamespace()}</p>
            <p>Cluster: {vault.cluster}</p>
            <p>Age: {vault.getAge()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AsoOverview;
