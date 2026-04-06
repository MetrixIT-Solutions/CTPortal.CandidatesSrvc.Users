/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const util = require('../lib/util');
const tokens = require('../tokens');
const euUsersEdsSrvc = require('../services/EuUsersEdsSrvc');
const euUsersEdsCv = require('./apiVldns/EuUsersEdsCtrlVldns');
const SetRes = require('../SetRes');

const getEuUserEdctnView = (req, res) => {
  if (req.headers.ctpeuatoken) {
    if (req.headers.ctpeuua) {
      const devInfo = JSON.parse(req.headers.ctpeuua);
      tokens.refreshToken(req.headers.ctpeuatoken, req.ip || devInfo.ip, res, (tData) => {
        const tv = euUsersEdsCv.tokenVldn(tData);
        if (tv.flag) {
          euUsersEdsSrvc.getEuUserEdctnView(tData.tokenData, (resObj) => {
            const apiRes = {...resObj, userObj: tData?.data};
            util.sendApiRes(res, apiRes);
          });
        } else util.sendApiRes(res, tv.result);
      });
    } else util.sendApiRes(res, SetRes.headersRequired()); 
  } else util.sendApiRes(res, SetRes.tokenRequired());
}

module.exports = {
   getEuUserEdctnView
};
