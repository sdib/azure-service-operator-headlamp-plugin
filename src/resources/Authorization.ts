import { AsoResource, IAsoResource } from './common';

export interface AsoRoleAssignment extends IAsoResource {
  spec: {
    azureName?: string;
    condition?: string;
    conditionVersion?: string;
    delegatedManagedIdentityResourceReference?: {
      armId?: string;
      group?: string;
      kind?: string;
      name?: string;
    };
    description?: string;
    owner: {
      armId?: string;
      group?: string;
      kind?: string;
      name?: string;
    };
    principalId?: string;
    principalType?: 'Device' | 'Group' | 'ServicePrincipal' | 'User' | 'ForeignGroup' | 'unknown';
    roleDefinitionReference?: any;
  };
}

export class RoleAssignment extends AsoResource<AsoRoleAssignment> {
  static kind = 'RoleAssignment';
  static apiName = 'roleassignments';
  static apiVersion = 'authorization.azure.com/v1api20200801preview';
  static isNamespaced = true;
}
