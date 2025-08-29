import { Skeleton, Table } from '@mantine/core';

export default function PurchaseHistorySkeleton({
  numberOfRows,
}: {
  numberOfRows: number;
}) {
  return (
    <>
      {Array.from({ length: numberOfRows }).map((_, index) => (
        <Table.Tr key={index}>
          <Table.Td className='w-3/12'>
            <Skeleton
              height={20}
              width='70%'
            />
          </Table.Td>
          <Table.Td className='w-5/12'>
            <Skeleton
              height={20}
              width='90%'
            />
          </Table.Td>
          <Table.Td className='w-3/12 pl-10'>
            <Skeleton
              height={20}
              width='50%'
            />
          </Table.Td>
          <Table.Td>
            <Skeleton
              height={20}
              width='40%'
            />
          </Table.Td>
        </Table.Tr>
      ))}
    </>
  );
}
