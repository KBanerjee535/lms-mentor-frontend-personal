import { Skeleton, Table } from '@mantine/core';

export default function KeywordListSkeleton({
  numberOfItem,
  canEdit,
}: {
  numberOfItem: number;
  canEdit?: boolean;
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

          <Table.Td className='flex justify-end'>
            {canEdit && (
              <Skeleton
                height={25}
                width='5%'
              />
            )}
          </Table.Td>
        </Table.Tr>
      ))}
    </>
  );
}
