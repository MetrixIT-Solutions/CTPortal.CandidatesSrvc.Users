/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const viewWrkAuthByUserId = (tData) => {
  return { delFlag: false, uid: tData.iss, b2b: tData.b2b }
}

module.exports = {
  viewWrkAuthByUserId
};
