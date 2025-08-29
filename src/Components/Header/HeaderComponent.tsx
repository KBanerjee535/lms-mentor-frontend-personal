import { Burger, useMantineColorScheme, useMantineTheme } from '@mantine/core';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import { Link } from 'react-router-dom';

import Logo from '../../assets/images/mentor-logo.png';

export default function HeaderComponent({
  handleMobileDrawer,
  sidebarOpened,
}: {
  handleMobileDrawer?: any;
  sidebarOpened?: boolean;
}) {
  const theme = useMantineTheme();
  const { colorScheme } = useMantineColorScheme();
  const isDark = colorScheme === 'dark';
  return (
    <div>
      <nav className=' shadow-md md:hidden'>
        <div className='flex justify-between items-center px-5 sm:px-8 py-5'>
          <Link
            to={adminRoutes.admin.course.list.path}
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
          <div className='-mr-2 md:hidden flex justify-end py-2 items-center'>
            <Burger
              opened={sidebarOpened || false}
              onClick={handleMobileDrawer}
            />
          </div>
        </div>
      </nav>
    </div>
  );
}
