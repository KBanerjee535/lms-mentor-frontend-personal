import { fork, put, takeEvery } from 'redux-saga/effects';

import { userSliceActions } from './User.Slice';
import appConfig from 'Lib/appConfig';
import { helperSliceActions } from '../Helper/Helper.Slice';
import { authRoutes } from 'Lib/Routes/AuthRoutes';

function* loginMiddleWare() {
  try {
    const user = localStorage.getItem(appConfig.storage.user) as string;
    yield put(userSliceActions.setUser(JSON.parse(user)));
  } catch (e) {
    console.trace(e);
    console.log(e);
  }
}

function* privilegeMiddleWare() {
  try {
    const privileges = localStorage.getItem(appConfig.storage.privileges) as string;
    yield put(userSliceActions.setPrivileges(JSON.parse(privileges)));
  } catch (e) {
    console.trace(e);
    console.log(e);
  }
}

function* loginSaga() {
  yield takeEvery(userSliceActions.login, loginMiddleWare);
}

function* getCurrentUserSaga() {
  yield takeEvery(userSliceActions.getCurrentUser, loginMiddleWare);
}
function* getPrivilegesSaga() {
  yield takeEvery(userSliceActions.getPrivileges, privilegeMiddleWare);
}

function* logOutMiddleWare() {
  yield put(helperSliceActions.setRedirectUrl(authRoutes.auth.login.path));
  yield put(userSliceActions.setUser(null));
  yield put(userSliceActions.setPrivileges(null));
}

function* logOutSaga() {
  yield takeEvery(userSliceActions.logout, logOutMiddleWare);
}

export default function* userSaga() {
  yield fork(loginSaga);
  yield fork(getCurrentUserSaga);
  yield fork(logOutSaga);
  yield fork(getPrivilegesSaga)
}
