/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const euUsersWrkExpsDaosimpl = require('../daos/daosimpls/EuUsersWrkExpsDaosImpl');
const euUsersWrkExpsDaos = require('../daos/EuUsersWrkExpsDaos');

const getEuUserWrkExpView = (tData, callback) => {
  const query = euUsersWrkExpsDaosimpl.viewWrkExpByUserId(tData);
  euUsersWrkExpsDaos.getEuUserWrkExpView(query, callback);
}

module.exports = {
  getEuUserWrkExpView
}
