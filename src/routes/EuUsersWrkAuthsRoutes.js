/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const euUsersWrkAuthsCtrl = require('../controllers/EuUsersWrkAuthsCtrl');

module.exports.controller = (app) => {

  app.get('/ctpeu/v1/eusr/workauth/view', euUsersWrkAuthsCtrl.getEuUserWrkAuthView);

};
