import { KubeObject, KubeObjectInterface } from '@kinvolk/headlamp-plugin/lib/k8s/cluster';

export interface AsoKeyVault extends KubeObjectInterface {
  spec: {
    azureName?: string;
    location?: string;
    owner?: {
      armId?: string;
    };
    properties?: {
      createMode?: string;
      enableRbacAuthorization?: boolean;
      networkAcls?: {
        bypass?: string;
        defaultAction?: string;
      };
      sku?: {
        family?: string;
        name?: string;
      };
      tenantId?: string;
    };
  };
}

export class KeyVault extends KubeObject<AsoKeyVault> {
  static kind = 'Vault';
  static apiName = 'vaults';
  static apiVersion = 'keyvault.azure.com/v1api20210401preview';
  static isNamespaced = true;
}
