import { K8s } from '@kinvolk/headlamp-plugin/lib';
import { useEffect, useMemo, useState } from 'react';

export function useAsoCheck() {
  const [crds] = K8s.ResourceClasses.CustomResourceDefinition.useList();
  const [asoCRDs, setAsoCrds] = useState([]);
  useEffect(() => {
    if (!crds) return;
    setAsoCrds(crds?.filter(crd => crd.metadata.name.includes('azure.com')));
  }, [crds]);
  const [resourceGroupCRD, allCrdsSuccessful] = useMemo(() => {
    const resourceGroupCRD = asoCRDs.find(
      crd => crd?.jsonData?.metadata?.name === 'resourcegroups.resources.azure.com'
    );
    const allCrdsSuccessful = asoCRDs.every(crd => {
      if (!crd) return true;
      const conditions = crd?.jsonData.status?.conditions || [];
      // Check if any condition has  status "True"
      const isSuccess = conditions.some(cond => cond.status === 'True');
      return isSuccess;
    });

    return [resourceGroupCRD, allCrdsSuccessful];
  }, [asoCRDs]);

  const asoCheck = useMemo(() => {
    const version =
      resourceGroupCRD?.jsonData?.metadata.labels?.['app.kubernetes.io/version'] ?? '';
    const namespace = resourceGroupCRD?.jsonData?.namespace ?? '';

    return {
      version,
      distribution: version ?? '',
      namespace,
    };
  }, [resourceGroupCRD]);

  return {
    ...asoCheck,
    allCrdsSuccessful,
  };
}
