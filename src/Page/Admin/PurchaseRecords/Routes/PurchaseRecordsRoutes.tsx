import React from 'react';
import { Route } from 'react-router-dom';

import { adminRoutes } from 'Lib/Routes/AdminRoutes';

const PurchaseRecordsList = React.lazy(() => import('../PurchaseRecordsList'));

export const PurchaseRecordsRoutes = [
  <Route key='purchaseRecordsRoutes'>
    <Route
      path={adminRoutes.admin.purchaseRecords.list.path}
      element={<PurchaseRecordsList />}
    />
  </Route>,
];
