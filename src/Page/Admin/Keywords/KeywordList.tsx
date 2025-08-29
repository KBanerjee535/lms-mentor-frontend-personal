import { useState } from 'react';
import { Modal, Table } from '@mantine/core';
import { useDebouncedState, useDisclosure } from '@mantine/hooks';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import useGetKeywordList from './Hooks/useGetKeywordList';
import PageTitleComponent from 'Components/PageTitle/PageTitleComponent';
import ThreeDotsIcon from 'Icons/ThreeDots-Icon';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import DropdownMenu from 'Components/DropdownMenu/DropdownMenu';
import KeywordListSkeleton from './Components/KeywordListSkeleton';
import { CustomModalHeader } from 'Components/CustomModalHeader/CustomModalHeader';
import KeywordCreateEditForm from './KeywordCreateEditForm';
import ConfirmationModal from 'Components/ConfirmationModal/ConfirmationModal';
import useDeleteKeyword from './Hooks/useDeleteKeyword';
import useGetPermissions from 'Lib/Hooks/useGetPermissions';
import { useAppSelector } from 'Lib/Store/hooks';
import { UserRoleType } from 'Page/Auth/Login/login.interface';
import { tableStyles } from 'styles/tableStyles';

export default function KeywordList() {
  const [selectedRowId, setSelectedRowId] = useState('');
  const [searchKeyword, setSearchKeyword] = useDebouncedState('', 700);
  const [currentPage, setCurrentPage] = useState(1);
  const user = useAppSelector((state) => state.user.currentUser);
  const { classes } = tableStyles();
  const { canCreateKeyword } = useGetPermissions();

  const [keywordAddModal, { open: addModalOpen, close: addModalClose }] =
    useDisclosure(false);

  const { keywords, setNoOfPage, loadingStateForKeywordList, fetchKeywords } =
    useGetKeywordList({
      searchValue: searchKeyword,
      currentPage: currentPage,
    });

  const [
    keywordDeleteModal,
    { open: deleteModalOpen, close: deleteModalClose },
  ] = useDisclosure(false);

  const { onDeleteKeyword, loadingStateForCategoryDelete } = useDeleteKeyword({
    refetchKeywords: fetchKeywords,
  });

  return (
    <ContentFrame>
      <PageTitleComponent
        title='List of Keywords'
        additionalButton={canCreateKeyword ? true : false}
        buttonText='Add Keyword'
        setSearchKeyword={setSearchKeyword}
        onClick={() => addModalOpen()}
      />

      <div>
        <Table.ScrollContainer
          minWidth={500}
          type='native'
          className='rounded-lg p-4 whitespace-nowrap lg:whitespace-normal'>
          <Table
            verticalSpacing='sm'
            horizontalSpacing='md'
            className={`${classes.container} rounded-lg overflow-hidden`}>
            <Table.Thead>
              <Table.Tr className={classes.tableHeading}>
                <Table.Th>Keyword Name</Table.Th>

                <Table.Th style={{ width: '80px' }}></Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {!loadingStateForKeywordList &&
                keywords?.keyword.map((row) => (
                  <Table.Tr
                    key={row.id}
                    className={`ease-in-out duration-75 ${classes.rowHover}`}>
                    <Table.Td className='capitalize w-3/12'>
                      {row.keyword}
                    </Table.Td>

                    <Table.Td className='flex justify-end'>
                      {user?.account.role !== UserRoleType.SUPERADMIN && (
                        <DropdownMenu
                          menuItems={[
                            {
                              label: 'Edit',
                              action: () => {
                                addModalOpen();
                                setSelectedRowId(String(row.id));
                              },
                            },
                            {
                              label: 'Delete',
                              action: () => {
                                deleteModalOpen();
                                setSelectedRowId(String(row.id));
                              },
                            },
                          ]}
                          buttonIcon={<ThreeDotsIcon />}
                        />
                      )}
                    </Table.Td>
                  </Table.Tr>
                ))}
              {loadingStateForKeywordList && (
                <KeywordListSkeleton numberOfItem={5} />
              )}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {keywords?.keyword.length === 0 && !loadingStateForKeywordList && (
          <div className='flex justify-center items-center min-h-96'>
            {searchKeyword ? (
              <NoDataFound
                type='SEARCH'
                content='No Results'
              />
            ) : (
              <NoDataFound
                type='NODATA'
                content='No Data yet!'
              />
            )}
          </div>
        )}
        <CustomPagination
          loadingState={loadingStateForKeywordList}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          setNoOfPage={setNoOfPage}
          listItem={keywords}
        />
        <Modal
          size='lg'
          opened={keywordAddModal}
          onClose={() => {
            addModalClose();
            setSelectedRowId('');
          }}
          closeOnClickOutside={false}
          title={
            <CustomModalHeader
              title={selectedRowId ? 'Update Keyword' : 'Add New Keyword'}
            />
          }
          centered>
          <KeywordCreateEditForm
            refetchKeywords={fetchKeywords}
            onClose={addModalClose}
            keywordId={selectedRowId}
            setSelectedRowId={setSelectedRowId}
          />
        </Modal>
        <Modal
          size={window.innerWidth > 768 ? '460' : ''}
          closeOnClickOutside={false}
          opened={keywordDeleteModal}
          onClose={deleteModalClose}
          centered>
          <ConfirmationModal
            isLoading={loadingStateForCategoryDelete}
            title='Delete Keyword'
            description='Are you sure you want to delete this keyword?'
            buttonTitle='Delete'
            onCancel={() => {
              deleteModalClose();
              setSelectedRowId('');
            }}
            onSubmit={() => {
              onDeleteKeyword(
                selectedRowId,
                deleteModalClose,
                setSelectedRowId
              );
            }}
          />
        </Modal>
      </div>
    </ContentFrame>
  );
}
