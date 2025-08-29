import { Skeleton, Table } from '@mantine/core';

export default function PurchaseRecordsSkeleton({
  numberOfItem,
}: {
  numberOfItem: number;
}) {
  return (
    <>
      {Array.from({ length: numberOfItem }).map((_, index) => (
        <Table.Tr
          key={index}
          className='bg-white'>
          <Table.Td className='w-3/12'>
            <Skeleton
              height={20}
              width='70%'
            />
          </Table.Td>
          <Table.Td className='w-6/12'>
            <Skeleton
              height={20}
              width='90%'
            />
          </Table.Td>
          <Table.Td className='pl-10'>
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
