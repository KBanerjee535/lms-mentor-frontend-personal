import { Skeleton, Table } from '@mantine/core';

export default function ChapterListSkeleton({
  numberOfItem,
}: {
  numberOfItem: number;
}) {
  return (
    <>
      {Array.from({ length: numberOfItem }).map((_, index) => (
        <Table.Tr key={index}>
          <Table.Td className='w-3/12'>
            <Skeleton
              height={25}
              width='70%'
            />
          </Table.Td>
          <Table.Td className='w-6/12'>
            <Skeleton
              height={25}
              width='90%'
            />
          </Table.Td>

          <Table.Td className='flex justify-end'></Table.Td>
        </Table.Tr>
      ))}
    </>
  );
}
