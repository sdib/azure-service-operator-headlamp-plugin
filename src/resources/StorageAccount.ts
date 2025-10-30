import { KubeObject, KubeObjectInterface } from '@kinvolk/headlamp-plugin/lib/k8s/cluster';

export interface AsoStorageAccount extends KubeObjectInterface {
  spec: {
    accessTier?: string;
    allowBlobPublicAccess?: boolean;
    allowSharedKeyAccess?: boolean;
    azureName?: string;
    kind?: string;
    location?: string;
    minimumTlsVersion?: string;
    owner?: {
      armId?: string;
    };
    sku?: {
      name?: string;
    };
    supportsHttpsTrafficOnly?: boolean;
  };
}

export class StorageAccount extends KubeObject<AsoStorageAccount> {
  static kind = 'StorageAccount';
  static apiName = 'storageaccounts';
  static apiVersion = 'storage.azure.com/v1api20210401';
  static isNamespaced = true;
}
