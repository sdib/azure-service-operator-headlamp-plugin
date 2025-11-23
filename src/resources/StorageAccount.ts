import { KubeMetadata } from '@kinvolk/headlamp-plugin/lib/lib/k8s/cluster';
import { AsoResource, IAsoResource } from './common';

export interface AsoStorageAccount extends IAsoResource {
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

export class StorageAccount extends AsoResource<AsoStorageAccount> {
  static kind = 'StorageAccount';
  static apiName = 'storageaccounts';
  static apiVersion = ['storage.azure.com/v1api20230101', 'storage.azure.com/v1api20210401'];
  static isNamespaced = true;
}

export interface AsoStorageAccountsBlobServices extends IAsoResource {
  spec: {
    owner?: {
      name?: string;
    };
  };
  metadata: {
    ownerReferences?: Array<{
      apiVersion?: string;
      kind?: string;
      name?: string;
      uid?: string;
    }>;
  } & KubeMetadata;
}

export class StorageAccountsBlobServices extends AsoResource<AsoStorageAccountsBlobServices> {
  static kind = 'StorageAccountsBlobService';
  static apiName = 'storageaccountsblobservices';
  static apiVersion = ['storage.azure.com/v1api20230101', 'storage.azure.com/v1api20210401'];
  static isNamespaced = true;
}

export interface AsoStorageAccountsBlobServicesContainer extends IAsoResource {
  spec: {
    azureName?: string;
    owner?: {
      name?: string;
    };
  };
  metadata: {
    ownerReferences?: Array<{
      apiVersion?: string;
      kind?: string;
      name?: string;
      uid?: string;
    }>;
    resourceVersion?: string;
    uid?: string;
  } & KubeMetadata;
}

export class StorageAccountsBlobServicesContainer extends AsoResource<AsoStorageAccountsBlobServicesContainer> {
  static kind = 'StorageAccountsBlobServicesContainer';
  static apiName = 'storageaccountsblobservicescontainers';
  static apiVersion = ['storage.azure.com/v1api20230101', 'storage.azure.com/v1api20210401'];
  static isNamespaced = true;
}
