import { Link, useNavigate } from 'react-router-dom';
import {
  Avatar,
  Button,
  Divider,
  Indicator,
  Menu,
  useMantineTheme,
} from '@mantine/core';
import { MdNotificationsActive } from 'react-icons/md';

import SearchField from 'Components/SearchField/SearchField';
import { authRoutes } from 'Lib/Routes/AuthRoutes';
import { useAppSelector } from 'Lib/Store/hooks';
import { userRoutes } from 'Lib/Routes/UserRoutes';
import Logo from '../../../assets/images/mentor-logo.png';
import { ActionIcon, useMantineColorScheme } from '@mantine/core';
import { FiSun, FiMoon } from 'react-icons/fi';

export default function Header({
  setSearchKeyword,
  isSearch = true,
}: {
  setSearchKeyword?: React.Dispatch<React.SetStateAction<string>>;
  isSearch?: boolean;
}) {
  const navigate = useNavigate();
  const theme = useMantineTheme();

  const user = useAppSelector((state) => state.user.currentUser?.account.user);
  const notificationCount = useAppSelector(
    (state) => state.helper.notificationCount
  );

  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <div className='px-8 py-4 md:py-6 w-full custom-shadow-user'>
      <div className={`md:flex justify-between `}>
        <Link
          to={userRoutes.user.course.list.path}
          className='flex items-center'>
          <img
            src={Logo}
            alt='Logo'
            className='w-10 h-10'
          />
          <span
            className='ml-3 text-2xl font-bold cursor-pointer'
            style={{
              color: isDark ? theme.colors.dark[0] : theme.colors.gray[6],
            }}>
            Mentor-LMS
          </span>
        </Link>

        <ul className='md:flex items-center md:justify-end gap-10 my-5 md:my-0'>
          {isSearch && (
            <li>
              <SearchField
                size='md'
                onChange={(e) => setSearchKeyword && setSearchKeyword(e)}
              />
            </li>
          )}

          {/* Notification Icon with Count */}
          {user?.id && (
            <div className='flex md:block justify-center md:justify-start mt-10 md:mt-0'>
              <li className='relative'>
                <Indicator
                  color='red'
                  size={22}
                  label={notificationCount}
                  disabled={Number(notificationCount) === 0}
                  withBorder
                  processing={false}>
                  <MdNotificationsActive
                    className='w-7 h-7 cursor-pointer'
                    onClick={() => navigate(userRoutes.user.notification.path)}
                  />
                </Indicator>
              </li>
            </div>
          )}

          <div className='flex md:block justify-center md:justify-start mt-10 md:mt-0'>
            <li className='relative'>
              <ActionIcon
                onClick={toggleColorScheme}
                size='lg'
                variant='default'>
                {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
              </ActionIcon>
            </li>
          </div>

          {/* My Learning and Profile Menus */}
          {user?.id && (
            <div className='md:flex items-center gap-8'>
              <div className='flex  justify-center md:justify-start my-6 md:my-0'>
                <li>
                  <Menu
                    shadow='md'
                    width={200}
                    position='bottom-end'>
                    <Menu.Target>
                      <span className='cursor-pointer text-sm'>
                        My Learning
                      </span>
                    </Menu.Target>

                    <Menu.Dropdown className='py-2'>
                      <Menu.Item
                        className='py-4'
                        onClick={() =>
                          navigate(
                            userRoutes.user.myLearning.courseLibrary.path
                          )
                        }>
                        My Lists
                      </Menu.Item>
                      <Divider />

                      <Menu.Item
                        className='py-4'
                        onClick={() =>
                          navigate(userRoutes.user.myLearning.wishlist.path)
                        }>
                        Wishlist
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </li>
              </div>

              <div className='flex justify-center md:justify-start'>
                <li>
                  <Menu
                    shadow='md'
                    width={200}
                    position='bottom-end'>
                    <Menu.Target>
                      <Avatar
                        className='cursor-pointer'
                        name={user.name || 'NA'}
                        color='initials'
                        allowedInitialsColors={['blue', 'red']}
                      />
                    </Menu.Target>

                    <Menu.Dropdown className='py-2'>
                      <Menu.Item
                        className='py-4'
                        onClick={() => navigate(userRoutes.user.profile.path)}>
                        Profile
                      </Menu.Item>
                      <Divider />
                      <Menu.Item
                        className='py-4'
                        onClick={() =>
                          navigate(userRoutes.user.purchaseHistory.path)
                        }>
                        Purchase History
                      </Menu.Item>
                      <Divider />
                      <Menu.Item
                        className='py-4'
                        onClick={() => navigate(authRoutes.auth.logout.path)}>
                        Log out
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </li>
              </div>
            </div>
          )}

          {/* Login and Sign Up Buttons for unauthenticated users */}
          {!user?.id && (
            <>
              <Button
                onClick={() => navigate(authRoutes.auth.register.path)}
                variant='outline'>
                <li>Sign up</li>
              </Button>

              <Button onClick={() => navigate(authRoutes.auth.login.path)}>
                <li>Log in</li>
              </Button>
            </>
          )}
        </ul>
      </div>
    </div>
  );
}
