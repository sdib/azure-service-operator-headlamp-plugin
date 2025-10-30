import { KubeObject, KubeObjectInterface } from '@kinvolk/headlamp-plugin/lib/k8s/cluster';

export interface AsoPrivateEndpoint extends KubeObjectInterface {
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

export class PrivateEndpoint extends KubeObject<AsoPrivateEndpoint> {
  static kind = 'PrivateEndpoint';
  static apiName = 'privateendpoints';
  static apiVersion = 'network.azure.com/v1api20220701';
  static isNamespaced = true;
}
