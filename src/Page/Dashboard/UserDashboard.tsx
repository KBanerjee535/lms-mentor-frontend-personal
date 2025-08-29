import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Skeleton } from '@mantine/core';
import { useViewportSize } from '@mantine/hooks';

import './_dashboardPage.scoped.scss';

function UserDashboardLoadingUi() {
  const { height } = useViewportSize();
  return <Skeleton height={height} />;
}
export default function UserDashboardPage() {
  return (
    <div className='w-full'>
      <Suspense fallback={<UserDashboardLoadingUi />}>
        <Outlet />
      </Suspense>
    </div>
  );
}
