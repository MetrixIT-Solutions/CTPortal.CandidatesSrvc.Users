/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const B2BEuCerts = require('../schemas/B2BEndUsersCerts');

const getEuUserCertsView = (query, callback) => {
  B2BEuCerts.find(query).then((resObj) => {
    if (resObj && resObj.length) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nD = SetRes.noData([]);
      callback(nD);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/EuUsersDaos.js, at getEuUserCertsView:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
};

module.exports = {
  getEuUserCertsView
};