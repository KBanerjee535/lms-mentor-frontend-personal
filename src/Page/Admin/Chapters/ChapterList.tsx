import { useDebouncedState, useDisclosure } from '@mantine/hooks';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Modal, Table } from '@mantine/core';
import { useLazyQuery } from '@apollo/client';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import useGetChapterList from './Hooks/useChapterList';
import PageTitleComponent from 'Components/PageTitle/PageTitleComponent';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import ThreeDotsIcon from 'Icons/ThreeDots-Icon';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import ChapterListSkeleton from './Components/ChapterListSkeleton';
import useDeleteChapter from './Hooks/useDeleteChapter';
import ConfirmationModal from 'Components/ConfirmationModal/ConfirmationModal';
import { getCourseNameQuery } from './graphql/getCourseName.query';
import DropdownMenu from 'Components/DropdownMenu/DropdownMenu';
import { tableStyles } from 'styles/tableStyles';

export default function ChapterList() {
  const params = useParams();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useDebouncedState('', 700);
  const [selectedRowId, setSelectedRowId] = useState('');
  const { classes } = tableStyles();
  const [
    viewCourseName,
    { loading: loadingStateForCourseName, data: courseName },
  ] = useLazyQuery(getCourseNameQuery);

  useEffect(() => {
    if (params.courseId) {
      viewCourseName({
        fetchPolicy: 'no-cache',
        variables: {
          viewCourseInput: {
            id: params.courseId,
          },
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.courseId]);

  const {
    listOfChapter,
    loadingStateForChapterList,
    setNoOfPage,
    fetchChapter,
  } = useGetChapterList({
    searchValue: searchKeyword,
    currentPage: currentPage,
  });
  const { onDeleteChapter, loadingStateForChapterDelete } = useDeleteChapter({
    refetchChapter: fetchChapter,
  });

  const [
    chapterDeleteModal,
    { open: deleteModalOpen, close: deleteModalClose },
  ] = useDisclosure(false);

  return (
    <ContentFrame>
      <PageTitleComponent
        backButton={true}
        isSubheadingLoading={loadingStateForCourseName}
        courseName={courseName?.viewCourse.name}
        className='pt-0'
        title='List of Chapters'
        additionalButton={true}
        buttonText='Add Chapter'
        setSearchKeyword={setSearchKeyword}
        onClick={() =>
          navigate(
            adminRoutes.admin.course.chapter.create.fullPath(
              String(params.courseId)
            )
          )
        }
      />
      <div>
        <Table.ScrollContainer
          minWidth={500}
          type='native'
          className='rounded-lg p-4'>
          <Table
            verticalSpacing='sm'
            horizontalSpacing='md'
            className={`rounded-lg overflow-hidden ${classes.container}`}>
            <Table.Thead>
              <Table.Tr className={classes.tableHeading}>
                <Table.Th>Chapter Name</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th style={{ width: '80px' }}></Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {!loadingStateForChapterList &&
                listOfChapter?.chapter.map((row) => (
                  <Table.Tr
                    key={row.id}
                    className={`ease-in-out duration-75 ${classes.rowHover}`}>
                    <Table.Td className='capitalize w-3/12'>
                      {row.title}
                    </Table.Td>
                    <Table.Td className='capitalize w-6/12'>
                      {row.description}
                    </Table.Td>
                    <Table.Td className='flex justify-end'>
                      <DropdownMenu
                        menuItems={[
                          {
                            label: 'Edit',
                            action: () => {
                              navigate(
                                adminRoutes.admin.course.chapter.update.fullPath(
                                  String(params.courseId),
                                  String(row.id)
                                )
                              );
                            },
                          },
                          {
                            label: 'Delete',
                            action: () => {
                              deleteModalOpen();
                              setSelectedRowId(String(row.id));
                            },
                          },
                          {
                            label: 'Videos',
                            action: () => {
                              navigate(
                                adminRoutes.admin.course.chapter.videoList.fullPath(
                                  String(params.courseId),
                                  String(row.id)
                                )
                              );
                            },
                          },
                        ]}
                        buttonIcon={<ThreeDotsIcon />}
                      />
                    </Table.Td>
                  </Table.Tr>
                ))}
              {loadingStateForChapterList && (
                <ChapterListSkeleton numberOfItem={5} />
              )}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {listOfChapter?.chapter.length === 0 && !loadingStateForChapterList && (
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
          loadingState={loadingStateForChapterList}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          setNoOfPage={setNoOfPage}
          listItem={listOfChapter}
        />
        <Modal
          size={window.innerWidth > 768 ? '460' : ''}
          closeOnClickOutside={false}
          opened={chapterDeleteModal}
          onClose={deleteModalClose}
          centered>
          <ConfirmationModal
            title='Delete Chapter'
            description='Are you sure you want to delete this chapter?'
            buttonTitle='Delete'
            isLoading={loadingStateForChapterDelete}
            onCancel={() => {
              deleteModalClose();
            }}
            onSubmit={() => {
              onDeleteChapter(selectedRowId, deleteModalClose);
            }}
          />
        </Modal>
      </div>
    </ContentFrame>
  );
}
