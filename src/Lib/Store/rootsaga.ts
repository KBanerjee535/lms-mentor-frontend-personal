import { all } from 'redux-saga/effects';

import userSaga from './User/User.Saga';
import helperSaga from './User/Helper.Saga';

export default function* rootSaga() {
  yield all([
    userSaga(),
    helperSaga()
  ]);
}
