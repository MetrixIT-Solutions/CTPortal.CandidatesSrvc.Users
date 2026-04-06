/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const B2BEuUsersWrkExps = require('../schemas/B2BEndUsersWrkExps');

const getEuUserWrkExpView = (query, callback) => {
  B2BEuUsersWrkExps.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nD = SetRes.noData({});
      callback(nD);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/EuUsersWrkExpsDaos.js, at getEuUserWrkExpView:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
};

module.exports = {
  getEuUserWrkExpView
};