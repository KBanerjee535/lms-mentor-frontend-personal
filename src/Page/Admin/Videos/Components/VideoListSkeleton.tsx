import { Skeleton, Table } from '@mantine/core';

export default function VideoListSkeleton({
  numberOfItem,
  canEditCourse,
}: {
  numberOfItem: number;
  canEditCourse?: boolean;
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
          <Table.Td>
            <Skeleton
              height={25}
              width='50%'
            />
          </Table.Td>
          <Table.Td>
            <Skeleton
              height={25}
              width={80}
            />
          </Table.Td>
          {canEditCourse && <Table.Td></Table.Td>}
        </Table.Tr>
      ))}
    </>
  );
}
