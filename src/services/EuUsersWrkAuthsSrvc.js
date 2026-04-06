/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const euUsersWrkAuthsDaosImpl = require('../daos/daosimpls/EuUsersWrkAuthsDaosImpl');
const euUsersWrkAuthsDao = require('../daos/EuUsersWrkAuthsDaos');

const getEuUserWrkAuthView = (tData, callback) => {
  const query = euUsersWrkAuthsDaosImpl.viewWrkAuthByUserId(tData);
  euUsersWrkAuthsDao.getEuUserWrkAuthView(query, callback);
}

module.exports = {
  getEuUserWrkAuthView
}
