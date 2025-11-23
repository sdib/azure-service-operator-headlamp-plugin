import { KubeObject, KubeObjectInterface } from '@kinvolk/headlamp-plugin/lib/K8s/cluster';

export interface IAsoResource extends KubeObjectInterface {}

export class AsoResource<T extends IAsoResource> extends KubeObject<T> {
  get ownerName(): string {
    return this.jsonData.spec.owner?.name || '';
  }

  get detailsRoute(): string {
    const apiName = (this.constructor as any).apiName;
    return `aso.${apiName}.details`;
  }

  get listRoute(): string {
    const apiName = (this.constructor as any).apiName;
    return `aso.${apiName}`;
  }
}
