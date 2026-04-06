/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const euUsersCertsDaosimpl = require('../daos/daosimpls/EuUsersCertsDaosImpl');
const euUsersCertsDao = require('../daos/EuUsersCertsDaos');

const getEuUserCertsView = (tData, callback) => {
  const query = euUsersCertsDaosimpl.viewCertsByUserId(tData);
  euUsersCertsDao.getEuUserCertsView(query, callback);
}

module.exports = {
  getEuUserCertsView
}
