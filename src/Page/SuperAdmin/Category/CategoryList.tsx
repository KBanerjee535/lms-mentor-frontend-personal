import { useState } from 'react';
import { Modal, Table } from '@mantine/core';
import { useDebouncedState, useDisclosure } from '@mantine/hooks';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import PageTitleComponent from 'Components/PageTitle/PageTitleComponent';
import ThreeDotsIcon from 'Icons/ThreeDots-Icon';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import DropdownMenu from 'Components/DropdownMenu/DropdownMenu';
import { CustomModalHeader } from 'Components/CustomModalHeader/CustomModalHeader';
import ConfirmationModal from 'Components/ConfirmationModal/ConfirmationModal';
import KeywordListSkeleton from 'Page/Admin/Keywords/Components/KeywordListSkeleton';
import CategoryCreateUpdateForm from './CategoryCreateUpdateForm';
import useDeleteCategory from './Hooks/useDeleteCategory';
import useGetPermissions from 'Lib/Hooks/useGetPermissions';
import useGetCategoryList from './Hooks/useGetCategoryList';
import { tableStyles } from 'styles/tableStyles';

export default function CategoryList() {
  const [selectedRowId, setSelectedRowId] = useState('');
  const [searchKeyword, setSearchKeyword] = useDebouncedState('', 700);
  const [currentPage, setCurrentPage] = useState(1);
  const { classes } = tableStyles();
  const { canEditCategory } = useGetPermissions();

  const [categoryAddModal, { open: addModalOpen, close: addModalClose }] =
    useDisclosure(false);

  const {
    categories,
    setNoOfPage,
    loadingStateForCategoryList,
    fetchCategories,
  } = useGetCategoryList({
    searchValue: searchKeyword,
    currentPage: currentPage,
  });

  const [
    categoryDeleteModal,
    { open: deleteModalOpen, close: deleteModalClose },
  ] = useDisclosure(false);

  const { onDeleteCategory, loadingStateForCategoryDelete } = useDeleteCategory(
    {
      refetchKeywords: fetchCategories,
    }
  );

  return (
    <ContentFrame>
      <PageTitleComponent
        title='List of Categories'
        additionalButton={canEditCategory ? true : false}
        buttonText='Add Category'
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
            className={`rounded-lg overflow-hidden ${classes.container}`}>
            <Table.Thead>
              <Table.Tr className={classes.tableHeading}>
                <Table.Th>Category Name</Table.Th>

                <Table.Th style={{ width: '80px' }}></Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {!loadingStateForCategoryList &&
                categories?.categories.map((row) => (
                  <Table.Tr
                    key={row.id}
                    className={`ease-in-out duration-75 ${classes.rowHover}`}>
                    <Table.Td className='capitalize w-3/12'>
                      {row.name}
                    </Table.Td>

                    <Table.Td className='flex justify-end'>
                      {canEditCategory && (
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
              {loadingStateForCategoryList && (
                <KeywordListSkeleton numberOfItem={5} />
              )}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {categories?.categories.length === 0 &&
          !loadingStateForCategoryList && (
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
          loadingState={loadingStateForCategoryList}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          setNoOfPage={setNoOfPage}
          listItem={categories}
        />
        <Modal
          size='lg'
          opened={categoryAddModal}
          onClose={() => {
            addModalClose();
            setSelectedRowId('');
          }}
          closeOnClickOutside={false}
          title={
            <CustomModalHeader
              title={selectedRowId ? 'Update Category' : 'Add New Category'}
            />
          }
          centered>
          <CategoryCreateUpdateForm
            refetchKeywords={fetchCategories}
            onClose={addModalClose}
            categoryId={selectedRowId}
            setSelectedRowId={setSelectedRowId}
          />
        </Modal>
        <Modal
          size={window.innerWidth > 768 ? '460' : ''}
          closeOnClickOutside={false}
          opened={categoryDeleteModal}
          onClose={deleteModalClose}
          centered>
          <ConfirmationModal
            title='Delete Category'
            description='Are you sure you want to delete this category?'
            buttonTitle='Delete'
            isLoading={loadingStateForCategoryDelete}
            onCancel={() => {
              deleteModalClose();
              setSelectedRowId('');
            }}
            onSubmit={() => {
              onDeleteCategory(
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
