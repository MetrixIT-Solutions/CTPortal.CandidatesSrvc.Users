/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const util = require('../lib/util');
const tokens = require('../tokens');
const nrfcVldtn = require('./apiVldns/EuUsersNtfcVldns');
const NtfcSrvc = require('../services/EuUserNtfcStvc');

const postNotificationCreate = (req, res) => {    
  const vldRes = nrfcVldtn.ntfcCtrVldn(req);  
  if (vldRes.flag) {
    NtfcSrvc.usrNtfcCreate(req.body, (resObj) => {
      util.sendApiRes(res, resObj);
    });
  } else util.sendApiRes(res, vldRes.result);
}

const getNotificationList = (req, res) => {
  const vldRes = nrfcVldtn.getB2bNtfcListVldn(req);
  if (vldRes.flag) {
    const tData =  tokens.userTokenDecode(req.headers.ctpeuatoken);
    const tValid = nrfcVldtn.tokenVldn(tData);
    if (tValid.flag) {
      NtfcSrvc.getNotificationList(tData.tokenData, (resObj) => {
        const apiRes = { ...resObj, userObj: tData?.data };
        util.sendApiRes(res, apiRes);
      });
    } else util.sendApiRes(res, tValid.result);
  } else util.sendApiRes(res, vldRes.result);
}

const notificationsUpdate = (req, res) => {
  const vldRes = nrfcVldtn.PutB2bNtfcUpdtVldn(req);
  if (vldRes.flag) {
    const tData =  tokens.userTokenDecode(req.headers.ctpeuatoken);
    const tValid = nrfcVldtn.tokenVldn(tData);
      if (tValid.flag) {
        NtfcSrvc.putNotificationUpdate(req.body, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tValid.result);
  } else util.sendApiRes(res, vldRes.result);
}

module.exports = {
  postNotificationCreate, getNotificationList, notificationsUpdate
}