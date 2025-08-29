import {
  fork,
  put,
  takeEvery,
  call,
  CallEffect,
  PutEffect,
} from 'redux-saga/effects';

import { helperSliceActions } from 'Lib/Store/Helper/Helper.Slice';
import appConfig from 'Lib/appConfig';
import { AccountResponse, UserRoleType } from 'Page/Auth/Login/login.interface';
import { adminRoutes } from 'Lib/Routes/AdminRoutes';
import { userRoutes } from 'Lib/Routes/UserRoutes';
import { authRoutes } from 'Lib/Routes/AuthRoutes';

function getUserFromStorage() {
  const userStr = localStorage.getItem(appConfig.storage.user);
  return userStr ? JSON.parse(userStr) : null;
}

function* redirectUrlMiddleware(): Generator<
  CallEffect | PutEffect,
  void,
  AccountResponse
> {
  try {
    const user = yield call(getUserFromStorage);

    if (user) {
      const role = user?.account?.role;
      if (role === UserRoleType.ENDUSER) {
        yield put(
          helperSliceActions.setRedirectUrl(userRoutes.user.course.list.path)
        );
      } else {
        yield put(
          helperSliceActions.setRedirectUrl(adminRoutes.admin.course.list.path)
        );
      }
    } else {
      yield put(helperSliceActions.setRedirectUrl(authRoutes.auth.login.path));
    }
  } catch (e) {
    console.trace(e);
    console.log(e);
  }
}

function* getRedirectUrlSaga() {
  yield takeEvery(
    helperSliceActions.getRedirectUrl.type,
    redirectUrlMiddleware
  );
}

export default function* helperSaga() {
  yield fork(getRedirectUrlSaga);
}
