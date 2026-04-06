/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const euUsersPrflsDaoimpl = require('../daos/daosimpls/EuUsersProfilesDaosImpl');
const euUsersPrflsDao = require('../daos/EuUsersProfilesDaos');

const getEuProfileView = (tData, callback) => {
  const query = euUsersPrflsDaoimpl.viewProfileByUserId(tData);
  euUsersPrflsDao.getEuProfileAggView(query, callback);
}

module.exports = {
  getEuProfileView
}
