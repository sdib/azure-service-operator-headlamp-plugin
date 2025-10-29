import { KubeObject } from '@kinvolk/headlamp-plugin/lib/k8s/cluster';

export class KeyVault extends KubeObject {
  static kind = 'Vault';
  static apiName = 'vaults';
  static apiVersion = 'keyvault.azure.com/v1api20210401preview';
  static isNamespaced = true;
}
