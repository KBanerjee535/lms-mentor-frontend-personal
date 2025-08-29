import MenuLink from './MenuLink';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import { authRoutes } from 'Lib/Routes/AuthRoutes';
import { superAdminRoutes } from 'Lib/Routes/SuperAdminRoutes';
import useGetPermissions from 'Lib/Hooks/useGetPermissions';
import { useAppSelector } from 'Lib/Store/hooks';
import { UserRoleType } from 'Page/Auth/Login/login.interface';
import Logo from '../../../../assets/images/mentor-logo.png';
import {
  useMantineTheme,
  useMantineColorScheme,
  ActionIcon,
} from '@mantine/core';
import { FiSun, FiMoon } from 'react-icons/fi';

export default function SidebarComponent() {
  const user = useAppSelector((state) => state.user.currentUser);
  const { showCourseMenu, showUserMenu, showCategoryMenu, showKeywordMenu } =
    useGetPermissions();
  const theme = useMantineTheme();
  const { colorScheme, toggleColorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <div
      className='flex flex-col sm:flex-row '
      data-test-id='dashboard-sidebar'>
      <div className='w-72 h-screen'>
        <div className='flex items-center justify-between mt-10 mx-4'>
          <div className='flex items-center justify-start  no-underline'>
            <img
              src={Logo}
              alt='Logo'
              className='w-10 h-10'
            />
            <span
              className='ml-3 text-2xl font-bold'
              style={{
                color: isDark ? theme.colors.dark[0] : theme.colors.gray[6],
              }}>
              Mentor-LMS
            </span>
          </div>
          <ActionIcon
            onClick={toggleColorScheme}
            size='lg'
            variant='default'>
            {isDark ? <FiSun size={18} /> : <FiMoon size={18} />}
          </ActionIcon>
        </div>
        <nav className='mt-10 px-6 '>
          {showCourseMenu && (
            <MenuLink
              text='Courses'
              activeMenuPaths='/dashboard/admin/course'
              link={adminRoutes.admin.course.list.path}
            />
          )}
          {showKeywordMenu && (
            <MenuLink
              text='Keywords'
              activeMenuPaths={adminRoutes.admin.keyword.list.path}
              link={adminRoutes.admin.keyword.list.path}
            />
          )}

          {showCategoryMenu && (
            <MenuLink
              text='Categories'
              activeMenuPaths={superAdminRoutes.superAdmin.category.list.path}
              link={superAdminRoutes.superAdmin.category.list.path}
            />
          )}
          {user?.account?.role === UserRoleType.ADMIN && (
            <MenuLink
              text='Videos'
              activeMenuPaths='/dashboard/admin/videos'
              link={adminRoutes.admin.video.list.path}
            />
          )}

          {showUserMenu && (
            <MenuLink
              text='Users'
              activeMenuPaths='/dashboard/super-admin/user'
              link={superAdminRoutes.superAdmin.user.list.path}
            />
          )}
          <MenuLink
            text='Settings'
            activeMenuPaths='settings'
            link={adminRoutes.admin.profile.path}
          />

          <MenuLink
            text='Logout'
            link={authRoutes.auth.logout.path}
          />
        </nav>
      </div>
    </div>
  );
}
