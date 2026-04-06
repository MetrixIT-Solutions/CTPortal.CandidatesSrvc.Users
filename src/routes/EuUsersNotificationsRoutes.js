/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const ntfcCtrl = require('../controllers/EuUsersNotfcCtrl');

module.exports.controller = (app) => {

  app.post('/ctpeu/v1/euser/notification/create', ntfcCtrl.postNotificationCreate);
  app.get('/ctpeu/v1/euser/notification/list', ntfcCtrl.getNotificationList);
  app.put('/ctpeu/v1/euser/notifications/update', ntfcCtrl.notificationsUpdate);

};
