/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const euu = require('../controllers/EuUsersCtrl');

module.exports.controller = (app, passport) => {

  app.get('/', euu.apiServerStatus);
  app.get('/ctpeu/v1/eusr/lead/view', euu.getEuUserLeadView);
  app.put('/ctpeu/v1/eusr/status/update', euu.putEuStatusUpdate);
  app.post('/ctpeu/v1/eusr/expiry/date/create', euu.postEuExpCreate);
  app.put('/ctpeu/v1/eusr/expiry/date/update/:recordId', euu.postEuExpryDateUpdate);
  app.get('/ctpeu/v1/eusr/expirydates/list', euu.getEuExpiryDatesList);

  app.post('/ctpeu/v1/eusr/lead/template/count', euu.postEuLeadTempCount);
};
