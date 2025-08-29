import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Drawer, Skeleton } from '@mantine/core';
import { useDisclosure, useViewportSize } from '@mantine/hooks';

import HeaderComponent from '../../Components/Header/HeaderComponent';
import SidebarComponent from './Components/Sidebar/SidebarComponent';
import { dashboardStyles } from '../../styles/dashBoardStyles';

function DashboardLoadingUi() {
  const { height } = useViewportSize();
  return <Skeleton height={height} />;
}
export default function DashboardPage() {
  const [opened, { open, close }] = useDisclosure(false);
  const { width } = useViewportSize();
  const { classes } = dashboardStyles();

  return (
    <div
      className='flex'
      data-test-id='dashboard-container'>
      {width > 768 && (
        <div className={classes.sidebar}>
          <SidebarComponent />
        </div>
      )}

      <Drawer
        opened={opened}
        onClose={close}
        className={classes.sidebar}>
        <SidebarComponent />
      </Drawer>

      <div
        className={`${classes.drawerBody} w-full`}
        data-test-id='dashboard-content'>
        <HeaderComponent
          handleMobileDrawer={open}
          sidebarOpened={opened}
        />
        <Suspense fallback={<DashboardLoadingUi />}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  );
}
