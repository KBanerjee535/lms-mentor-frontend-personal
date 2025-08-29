import { Button, Menu, Modal, Switch, Table } from '@mantine/core';
import { useDebouncedState, useDisclosure } from '@mantine/hooks';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import ContentFrame from 'Components/ContentFrame.tsx/ContentFrame';
import PageTitleComponent from 'Components/PageTitle/PageTitleComponent';
import ThreeDotsIcon from 'Icons/ThreeDots-Icon';
import useGetUserList from './Hooks/useGetUserList';
import NoDataFound from 'Components/NoDataFound/NoDataFound';
import CustomPagination from 'Components/CustomPagination/CustomPagination';
import { superAdminRoutes } from 'Lib/Routes/SuperAdminRoutes';
import { CustomModalHeader } from 'Components/CustomModalHeader/CustomModalHeader';
import InviteAdminForm from './InviteAdminForm';
import useDeactivateUser from './Hooks/useDeactivateUser';
import UserListSkeleton from './Components/UserListSkeleton';
import { tableStyles } from 'styles/tableStyles';

export default function UserList() {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useDebouncedState('', 700);
  const [currentPage, setCurrentPage] = useState(1);
  const { classes } = tableStyles();
  const [userAddModal, { open: addModalOpen, close: addModalClose }] =
    useDisclosure(false);

  const {
    listOfUser,
    loadingStateForUserList,
    setNoOfPage,
    fetchUser,
    setListOfUser,
  } = useGetUserList({
    searchValue: searchKeyword,
    currentPage: currentPage,
  });

  const { handleToggleUser } = useDeactivateUser();

  const handleToggleSwitch = (isChecked: boolean, userId: string) => {
    setListOfUser((prevState) => {
      if (!prevState) return prevState;

      return {
        ...prevState,
        users: prevState.users.map((user) =>
          user.id === userId ? { ...user, deactivated: isChecked } : user
        ),
      };
    });
  };

  return (
    <ContentFrame>
      <PageTitleComponent
        title='List of Users'
        additionalButton={true}
        setSearchKeyword={setSearchKeyword}
        buttonText='Invite Admin'
        onClick={() => addModalOpen()}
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
                <Table.Th>Username</Table.Th>
                <Table.Th>Email</Table.Th>
                <Table.Th>Role</Table.Th>
                <Table.Th className='hidden'>Active/Inactive</Table.Th>
                <Table.Th style={{ width: '80px' }}></Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {!loadingStateForUserList &&
                listOfUser?.users?.map((row) => (
                  <Table.Tr
                    key={row.id}
                    className={`ease-in-out duration-75 ${classes.rowHover}`}>
                    <Table.Td className='capitalize w-3/12'>
                      {row.username ?? 'N/A'}
                    </Table.Td>
                    <Table.Td className='capitalize w-5/12'>
                      {row.email !== '' ? row.email : 'N/A'}
                    </Table.Td>
                    <Table.Td>{row.role?.name ?? 'N/A'}</Table.Td>
                    <Table.Td className='hidden'>
                      <Switch
                        styles={{
                          thumb: {
                            cursor: 'pointer',
                          },
                        }}
                        size='md'
                        disabled={row.deactivated}
                        checked={!row.deactivated}
                        onChange={(v) => {
                          handleToggleSwitch(!v.target.checked, row.id);
                          handleToggleUser(row.id);
                        }}
                      />
                    </Table.Td>
                    <Table.Td>
                      <Menu
                        shadow='md'
                        width={200}
                        position='bottom-end'>
                        <Menu.Target>
                          <Button
                            size='md'
                            variant='transparent'>
                            <ThreeDotsIcon />
                          </Button>
                        </Menu.Target>

                        <Menu.Dropdown className='py-2'>
                          <Menu.Item
                            disabled={row.deactivated}
                            className='py-4'
                            onClick={() =>
                              navigate(
                                superAdminRoutes.superAdmin.user.details.fullPath(
                                  row.email
                                )
                              )
                            }>
                            View
                          </Menu.Item>
                        </Menu.Dropdown>
                      </Menu>
                    </Table.Td>
                  </Table.Tr>
                ))}
              {loadingStateForUserList && <UserListSkeleton numberOfItem={5} />}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {listOfUser?.users.length === 0 && !loadingStateForUserList && (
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
          loadingState={loadingStateForUserList}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          setNoOfPage={setNoOfPage}
          listItem={listOfUser}
        />
        <Modal
          size='lg'
          opened={userAddModal}
          onClose={() => {
            addModalClose();
          }}
          className='px-5'
          closeOnClickOutside={false}
          title={<CustomModalHeader title='Send Invitation' />}
          centered>
          <InviteAdminForm
            onClose={addModalClose}
            refetchUsers={fetchUser}
          />
        </Modal>
      </div>
    </ContentFrame>
  );
}
