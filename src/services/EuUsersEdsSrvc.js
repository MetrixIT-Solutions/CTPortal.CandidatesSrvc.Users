/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const euUsersEdsDaosimpl = require('../daos/daosimpls/EuUsersEdsDaosImpl');
const euUsersEdsDao = require('../daos/EuUsersEdsDaos');

const getEuUserEdctnView = (tData, callback) => {
  const query = euUsersEdsDaosimpl.viewEdctnByUserId(tData);
  euUsersEdsDao.getEuUserEdctnView(query, callback);
}

module.exports = {
  getEuUserEdctnView
}
