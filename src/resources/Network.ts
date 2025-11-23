import { AsoResource, IAsoResource } from './common';

export interface AsoPrivateEndpoint extends IAsoResource {
  spec: {
    azureName?: string;
    location?: string;
    owner?: {
      armId?: string;
    };
    privateLinkServiceConnections?: Array<{
      groupIds?: string[];
      name?: string;
      privateLinkServiceReference?: {
        group?: string;
        kind?: string;
        name?: string;
      };
    }>;
    subnet?: {
      reference?: {
        armId?: string;
      };
    };
  };
}

export class PrivateEndpoint extends AsoResource<AsoPrivateEndpoint> {
  static kind = 'PrivateEndpoint';
  static apiName = 'privateendpoints';
  static apiVersion = 'network.azure.com/v1api20220701';
  static isNamespaced = true;
}
