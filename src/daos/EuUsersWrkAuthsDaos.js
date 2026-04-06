/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const B2BEuUsersWrkAuths = require('../schemas/B2BEndUsersWrkAuths');

const getEuUserWrkAuthView = (query, callback) => {
  B2BEuUsersWrkAuths.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nD = SetRes.noData({});
      callback(nD);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/EuUsersWrkAuthsDaos.js, at getEuUserWrkAuthView:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
};

module.exports = {
  getEuUserWrkAuthView
};