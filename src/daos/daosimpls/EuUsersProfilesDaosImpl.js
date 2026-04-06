/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const config = require('config');

const viewProfileByUserId = (tData) => {
  return setProfileAggObj(tData)
}

module.exports = {
  viewProfileByUserId
};


const setProfileAggObj = (tData) => {
  const query = [{
    $match: {
      delFlag: false, b2b: tData.b2b, uid: tData.iss
    }
  }, {
    $lookup: {
      from: config.collB2BEndUsersAdrs,
      localField: 'uid',
      foreignField: 'uid',
      as: 'address',
    }
  }]
  return query;
}
