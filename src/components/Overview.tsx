import { K8s } from '@kinvolk/headlamp-plugin/lib';
import {
  Link,
  NameValueTable,
  SectionBox,
  StatusLabel,
  Table,
  TileChart,
} from '@kinvolk/headlamp-plugin/lib/components/common';
import { KubeObject, KubeObjectClass } from '@kinvolk/headlamp-plugin/lib/lib/k8s/cluster';
import Pod from '@kinvolk/headlamp-plugin/lib/lib/k8s/pod';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  useTheme,
} from '@mui/material';
import { FC, useEffect, useMemo, useState } from 'react';
import { useAsoCheck } from '../hooks/useAsoCheck';
import { RoleAssignment } from '../resources/Authorization';
import { AsoResource } from '../resources/common';
import { KeyVault } from '../resources/KeyVault';
import { PrivateEndpoint } from '../resources/Network';
import { StorageAccount } from '../resources/StorageAccount';
import { ASO404 } from './common/ASO';

function getFailedCount(items: KubeObject[] | null) {
  if (items === null) return 0;
  let failed = 0;
  for (const resource of items) {
    if (!resource.jsonData.status) {
      continue;
    } else if (resource.jsonData.spec?.suspend) {
      continue;
    } else if (Array.isArray(resource.jsonData.status.conditions)) {
      if (
        !resource.jsonData.status.conditions.some(
          condition => condition.type === 'Ready' && condition.status === 'True'
        )
      ) {
        failed++;
      }
    }
  }
  return failed;
}

// Helper to get success count for a resource class
function getSuccessCount(items: KubeObject[] | null) {
  if (items === null) return 0;

  let success = 0;
  for (const resource of items) {
    if (!resource.jsonData.status) {
      success++;
    } else if (resource.jsonData.spec?.suspend) {
      continue;
    } else if (Array.isArray(resource.jsonData.status.conditions)) {
      if (
        resource.jsonData.status.conditions.some(
          condition => condition.type === 'Ready' && condition.status === 'True'
        )
      ) {
        success++;
      }
    }
  }
  return success;
}

function getDisplayName(resourceClass: KubeObjectClass) {
  const nameMap = {
    vaults: 'Key Vaults',
    storageAccounts: 'Storage Accounts',
    privateEndpoints: 'Private Endpoints',
    roleAssignments: 'Role Assignments',
  };
  return nameMap[resourceClass.apiName] || resourceClass.apiName;
}

const AsoOverview: FC = () => {
  const [sortFilter, setSortFilter] = useState('failed');
  const asoCheck = useAsoCheck();

  const [vaults] = KeyVault.useList();
  const [storageAccounts] = StorageAccount.useList();
  const [privateEndpoints] = PrivateEndpoint.useList();
  const [roleAssignments] = RoleAssignment.useList();
  const [pods] = K8s.ResourceClasses.Pod.useList({
    namespace: asoCheck.namespace,
  });

  const controllers =
    pods?.filter(
      pod => pod.metadata.labels?.['app.kubernetes.io/name'] === 'azure-service-operator'
    ) ?? [];

  const handleSortFilterChange = event => {
    setSortFilter(event.target.value);
  };

  const sortedResourceClasses = useMemo(() => {
    const itemsWithClass = [
      { rc: StorageAccount, items: storageAccounts },
      { rc: KeyVault, items: vaults },
      { rc: PrivateEndpoint, items: privateEndpoints },
      { rc: RoleAssignment, items: roleAssignments },
    ];

    const resourceData = itemsWithClass.map(({ rc, items }) => ({
      rc,
      failed: getFailedCount(items),
      total: items?.length ?? 0,
      success: getSuccessCount(items),
      name: getDisplayName(rc),
    }));

    switch (sortFilter) {
      case 'failed':
        return resourceData.sort((a, b) => b.failed - a.failed).map(obj => obj.rc);
      case 'failed-asc':
        return resourceData.sort((a, b) => a.failed - b.failed).map(obj => obj.rc);
      case 'total':
        return resourceData.sort((a, b) => b.total - a.total).map(obj => obj.rc);
      case 'total-asc':
        return resourceData.sort((a, b) => a.total - b.total).map(obj => obj.rc);
      case 'success':
        return resourceData.sort((a, b) => b.success - a.success).map(obj => obj.rc);
      case 'success-asc':
        return resourceData.sort((a, b) => a.success - b.success).map(obj => obj.rc);
      case 'alphabetical':
        return resourceData.sort((a, b) => a.name.localeCompare(b.name)).map(obj => obj.rc);
      case 'alphabetical-desc':
        return resourceData.sort((a, b) => b.name.localeCompare(a.name)).map(obj => obj.rc);
      default:
        return resourceData.sort((a, b) => b.failed - a.failed).map(obj => obj.rc);
    }
  }, [vaults, storageAccounts, sortFilter]);

  if (!asoCheck.allCrdsSuccessful) {
    return <ASO404 />;
  }

  return (
    <div>
      <SectionBox
        title={
          <Box display="flex" alignItems="center" mt={2}>
            <Box mr={2} ml={4}>
              <h3>ASO Overview</h3>
            </Box>
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Sort By</InputLabel>
              <Select value={sortFilter} label="Sort By" onChange={handleSortFilterChange}>
                <MenuItem value="failed">Most Failed First</MenuItem>
                <MenuItem value="failed-asc">Least Failed First</MenuItem>
                <MenuItem value="total">Most Total Resources</MenuItem>
                <MenuItem value="total-asc">Least Total Resources</MenuItem>
                <MenuItem value="success">Most Successful</MenuItem>
                <MenuItem value="success-asc">Least Successful</MenuItem>
                <MenuItem value="alphabetical">Alphabetical A-Z</MenuItem>
                <MenuItem value="alphabetical-desc">Alphabetical Z-A</MenuItem>
              </Select>
            </FormControl>
          </Box>
        }
      >
        <Box display="flex" justifyContent="space-between" sx={{ flexWrap: 'wrap' }}>
          {sortedResourceClasses.map((resourceClass, idx) => (
            <Box width="300px" m={2} key={resourceClass.apiName || idx}>
              <AsoResourceOverview resourceClass={resourceClass} />
            </Box>
          ))}
        </Box>
      </SectionBox>
      <SectionBox title="ASO Checks">
        <Accordion>
          <AccordionSummary>
            <Box p={1} sx={{ display: 'flex', alignItems: 'center' }} gap={1}>
              <Box>Version Information</Box>
              <Box>
                <StatusLabel status={!!asoCheck.version ? 'success' : 'warning'}>
                  {asoCheck.version || 'Unknown'}
                </StatusLabel>
              </Box>
            </Box>
          </AccordionSummary>
        </Accordion>
        <Accordion>
          <AccordionSummary>
            <Box p={1}>
              <Box>Controllers</Box>
              {/* show status whether all controllers are ready or not */}
              {controllers?.length > 0 &&
                (controllers?.every(controller => controller.status?.phase === 'Running') ? (
                  <StatusLabel status="success">
                    <Box display="flex" alignItems="center">
                      <Box mt={0.2} mr={0.1}>
                        {/* <CheckIcon sx={{ width: 16, height: 16 }} />{' '} */}
                      </Box>
                      All Controllers Ready
                    </Box>{' '}
                  </StatusLabel>
                ) : (
                  <StatusLabel status="warning">
                    <Box display="flex" alignItems="center">
                      <Box mt={0.2} mr={0.1}>
                        {/* <CloseIcon sx={{ width: 16, height: 16 }} />{' '} */}
                      </Box>{' '}
                      Some Controllers Are Not Ready
                    </Box>
                  </StatusLabel>
                ))}
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Box p={2}>
              <Controllers controllers={controllers} />
            </Box>
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary>
            <Box p={1}>
              <Box>CRDs</Box>
              {/* see if all crds check passed */}
              {asoCheck.allCrdsSuccessful ? (
                <StatusLabel status="success">
                  <Box display="flex" alignItems="center">
                    <Box mt={0.2} mr={0.1}>
                      {/* <CheckIcon sx={{ width: 16, height: 16 }} />{' '} */}
                    </Box>
                    All Checks Passed
                  </Box>{' '}
                </StatusLabel>
              ) : (
                <StatusLabel status="warning">
                  <Box display="flex" alignItems="center">
                    <Box mt={0.2} mr={0.1}>
                      {/* <CloseIcon sx={{ width: 16, height: 16 }} /> */}
                    </Box>{' '}
                    Some CRDs Are Not Ready
                  </Box>
                </StatusLabel>
              )}
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Box p={2}>
              <CRDs />
            </Box>
          </AccordionDetails>
        </Accordion>
      </SectionBox>
    </div>
  );
};

// declare module '@mui/material/styles' {
//   interface Palette {
//     chartStyles: {
//       defaultFillColor: string;
//       fillColor: string;
//       labelColor: string;
//     };
//   }
//   interface PaletteOptions {
//     chartStyles?: {
//       defaultFillColor?: string;
//       fillColor?: string;
//       labelColor?: string;
//     };
//   }
// }

const AsoResourceOverview: FC<{ resourceClass: typeof AsoResource<any> }> = ({ resourceClass }) => {
  const [crds] = resourceClass.useList();
  const theme = useTheme();

  function makeData() {
    if (crds) {
      const total = crds.length;
      const [success, failed, suspended, processing] = getStatus(crds);

      // Calculate actual percentages
      const successPercent = total > 0 ? Math.round((success / total) * 100) : 0;
      const failedPercent = total > 0 ? Math.round((failed / total) * 100) : 0;
      const suspendedPercent = total > 0 ? Math.round((suspended / total) * 100) : 0;
      const processingPercent = total > 0 ? Math.round((processing / total) * 100) : 0;

      // Ensure percentages add up to 100%
      let adjustedSuccessPercent = successPercent;
      let adjustedFailedPercent = failedPercent;
      let adjustedSuspendedPercent = suspendedPercent;
      let adjustedProcessingPercent = processingPercent;

      const sum = successPercent + failedPercent + suspendedPercent + processingPercent;
      if (sum !== 100 && total > 0) {
        const diff = 100 - sum;
        // Add the difference to the largest segment
        const max = Math.max(successPercent, failedPercent, suspendedPercent, processingPercent);
        if (max === successPercent) {
          adjustedSuccessPercent += diff;
        } else if (max === failedPercent) {
          adjustedFailedPercent += diff;
        } else if (max === suspendedPercent) {
          adjustedSuspendedPercent += diff;
        } else {
          adjustedProcessingPercent += diff;
        }
      }

      return [
        {
          name: 'success',
          value: adjustedSuccessPercent,
          fill: theme.palette.chartStyles.fillColor,
        },
        {
          name: 'failed',
          value: adjustedFailedPercent,
          fill: '#DC7501',
        },
        {
          name: 'suspended',
          value: adjustedSuspendedPercent,
          fill: '#FDE100',
        },
        {
          name: 'processing',
          value: adjustedProcessingPercent,
          fill: '#2196F3',
        },
      ];
    }
    return [];
  }

  function getLabel() {
    if (crds) {
      const total = crds.length;
      if (total === 0) return '0%';

      const [success] = getStatus(crds);

      const percentage = Math.round((success / total) * 100);

      return `${percentage}%`;
    }
    return '0%';
  }

  const getStatus = (customResources: KubeObject[]) => {
    let success: number = 0;
    let failed: number = 0;
    let suspended: number = 0;
    let processing: number = 0;

    for (const resource of customResources) {
      // If no status at all, treat as success (original logic)
      if (!resource.jsonData.status) {
        success++;
      } else if (resource.jsonData.spec?.suspend) {
        suspended++;
      } else if (Array.isArray(resource.jsonData.status.conditions)) {
        if (
          resource.jsonData.status.conditions.some(
            condition => condition.type === 'Ready' && condition.status === 'True'
          )
        ) {
          success++;
        } else {
          failed++;
        }
      } else {
        // status exists but no conditions array: treat as processing
        processing++;
      }
    }

    return [success, failed, suspended, processing];
  };

  function makeLegend() {
    return (
      <Box>
        <Box>
          <Link routeName={`aso.${resourceClass.apiName}`}>{resourceClass.kind}s</Link>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
            <Box>
              {success}/{total} running
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
            <Box>
              {failed}/{total} failed
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
            <Box>
              {suspended}/{total} suspended
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box>
              {processing}/{total} processing
            </Box>
          </Box>
        </Box>
      </Box>
    );
  }

  if (crds === undefined || crds === null) {
    return null;
  }

  const total = crds.length;
  const [success, failed, suspended, processing] = getStatus(crds);

  return (
    <Box sx={{ position: 'relative' }}>
      <TileChart data={makeData()} total={100} label={getLabel()} legend={makeLegend()} />
    </Box>
  );
};

export default AsoOverview;

const Controllers: FC<{ controllers: Pod[] }> = ({ controllers }) => {
  return (
    <Table
      data={controllers}
      columns={[
        {
          header: 'Name',
          accessorKey: 'metadata.name',
        },
        {
          header: 'Namespace',
          accessorKey: 'metadata.namespace',
          Cell: ({ row: { original: item } }) => (
            <Link routeName="namespace" params={{ name: item.metadata.namespace }}>
              {item.metadata.namespace}
            </Link>
          ),
        },
        {
          header: 'Status',
          accessorFn: (item: Pod) => item.jsonData.status.phase,
        },
        {
          header: 'Image',
          accessorFn: (item: Pod) => item.spec.containers[0].image,
        },
      ]}
    />
  );
};

const CRDs: FC = () => {
  const [crds] = K8s.ResourceClasses.CustomResourceDefinition.useList();
  const [asoCrds, setAsoCrds] = useState([]);
  useEffect(() => {
    if (crds) setAsoCrds(crds?.filter(crd => crd.metadata.name.includes('azure.com')));
  }, [crds]);

  const rows = useMemo(() => {
    return asoCrds.map(crd => {
      return {
        name: (
          <Link routeName={'crd'} params={{ name: crd.metadata.name }}>
            {crd.metadata.name}
          </Link>
        ),
        value: crd?.status?.storedVersions.join(', '),
      };
    });
  }, [asoCrds]);
  return (
    <>
      <NameValueTable rows={rows} />
    </>
  );
};
