/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const ntfcDaoImpl = require('../daos/daosimpls/EuUsersNtfcDaoImpl');
const ntfcDao = require('../daos/EuUsersNotificationDaos');

const usrNtfcCreate = (reqBody, callback) => {
  const obj = ntfcDaoImpl.crtNtfcObj(reqBody);  
  ntfcDao.usrNtfcCreate(obj, callback);
}

const getNotificationList = (tData, callback) => {
  const query = ntfcDaoImpl.getNtfcList(tData);    
  ntfcDao.getNotificationList(query, callback);
}

const putNotificationUpdate = (reqBody, tData, callback) => {
  const obj = ntfcDaoImpl.ntfcUpdate(reqBody, tData);
  ntfcDao.notificationsUpdate(obj.query, obj.updateObj, callback);
}

module.exports = {
  usrNtfcCreate, getNotificationList, putNotificationUpdate
}