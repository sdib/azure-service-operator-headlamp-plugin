/*
Get all pods and then from them get the controllers for Azure Service Operator

*/
import { K8s } from '@kinvolk/headlamp-plugin/lib';
import { SectionBox, Table } from '@kinvolk/headlamp-plugin/lib/components/common';

export function AzureServiceOperatorRuntime() {
  const [pods] = K8s.ResourceClasses.Pod.useList();
  const [crds] = K8s.ResourceClasses.CustomResourceDefinition.useList();
  const manager = pods?.filter(pod => pod.metadata.labels?.['app'] === 'azure-service-operator');
  const controllers = [manager];
  return (
    <>
      <SectionBox title="Controllers">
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
              //   Cell: ({ row: { original: item } }) => (
              //     <Link routeName="namespace" params={{ name: item.metadata.namespace }}>
              //       {item.metadata.namespace}
              //     </Link>
              //   ),
            },
            // {
            //   header: 'Status',
            //   accessorFn: (item: Pod) => item.status,
            // },
            // {
            //   header: 'Image',
            //   accessorFn: item => <SourceLink url={item.spec.containers[0].image} />,
            // },
          ]}
        />
      </SectionBox>
      <SectionBox title="Custom Resource Definitions">
        <Table
          data={crds?.filter(crd => crd.metadata.name.includes('fluxcd.'))}
          columns={[
            {
              header: 'Name',
              accessorKey: 'metadata.name',
            },
            {
              header: 'Scope',
              accessorFn: item => item.spec.scope,
            },
            {
              header: 'Stored Versions',
              accessorFn: item => item?.status?.storedVersions.join(', '),
            },
          ]}
        />
      </SectionBox>
    </>
  );
}
