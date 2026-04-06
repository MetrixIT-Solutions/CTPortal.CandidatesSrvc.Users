/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

var cron = require('node-cron');

const util = require('../lib/util');
const SetRes = require('../SetRes');
const euCtrlVldns = require('../controllers/apiVldns/EuUsersCtrlVldns');
const euUsersSrvc = require('../services/EuUsersSrvc');
const tokens = require('../tokens');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiRes(res, resObj);
}

// --- Begin: CronJob for every friday in a week
cron.schedule('0 9 * * 5', () => {
  euUsersSrvc.getLeadsData('Weekly');
});

// --- Begin: CronJob for every month 26 
cron.schedule('0 0 26 * *', () => {
  euUsersSrvc.getLeadsData('Monthly');
});

const getEuUserLeadView = (req, res) => {
  if (req.headers.ctpeuatoken) {
    if (req.headers.ctpeuua) {
      const devInfo = JSON.parse(req.headers.ctpeuua);
      tokens.refreshToken(req.headers.ctpeuatoken, req.ip || devInfo.ip, res, (tData) => {
        const tv = euCtrlVldns.tokenVldn(tData);
        if (tv.flag) {
          euUsersSrvc.getEuUserLeadView(tData.tokenData, (resObj) => {
            const apiRes = {...resObj, userObj: tData?.data};
            util.sendApiRes(res, apiRes);
          });
        } else util.sendApiRes(res, tv.result);
      });
    } else util.sendApiRes(res, SetRes.headersRequired()); 
  } else util.sendApiRes(res, SetRes.tokenRequired());
}

const putEuStatusUpdate = (req, res) => {
  if (req.headers.ctpeuua) {
    const devInfo = JSON.parse(req.headers.ctpeuua);
    const vds = euCtrlVldns.statusVldn(req);
    if (vds.flag) {
      tokens.refreshToken(req.headers.ctpeuatoken, req.ip || devInfo.ip, res, (tData) => {
        const tv = euCtrlVldns.tokenVldn(tData);
        if (tv.flag) {
          euUsersSrvc.putEuStatusUpdate(req.body, tData.tokenData, (resObj) => {
            const apiRes = {...resObj, userObj: tData?.data};
            util.sendApiRes(res, apiRes);
          });
        } else util.sendApiRes(res, tv.result);
      });
    } else util.sendApiRes(res, vds.result);
  } else util.sendApiRes(res, SetRes.headersRequired());
}

const postEuExpCreate = (req, res) => {
  if (req.headers.ctpeuua) {
    const devInfo = JSON.parse(req.headers.ctpeuua);
    const vds = euCtrlVldns.euLfcCreateVldn(req);
    if (vds.flag) {
      tokens.refreshToken(req.headers.ctpeuatoken, req.ip || devInfo.ip, res, (tData) => {
        const tv = euCtrlVldns.tokenVldn(tData);
        if (tv.flag) {
          euUsersSrvc.postEuExpCreate(req.body, tData.tokenData, (resObj) => {
            const apiRes = { ...resObj, userObj: tData?.data };
            util.sendApiRes(res, apiRes);
          });
        } else util.sendApiRes(res, tv.result);
      });
    } else util.sendApiRes(res, vds.result);
  } else util.sendApiRes(res, SetRes.headersRequired());
}

const postEuExpryDateUpdate = (req, res) => {
  if (req.headers.ctpeuua) {
    const devInfo = JSON.parse(req.headers.ctpeuua);
    const vds = euCtrlVldns.euLfcUpdateVldn(req);
    if (vds.flag) {
      tokens.refreshToken(req.headers.ctpeuatoken, req.ip || devInfo.ip, res, (tData) => {
        const tv = euCtrlVldns.tokenVldn(tData);
        if (tv.flag) {
          euUsersSrvc.postEuExpryDateUpdate(req.params.recordId, req.body, tData.tokenData, (resObj) => {
            const apiRes = { ...resObj, userObj: tData?.data };
            util.sendApiRes(res, apiRes);
          });
        } else util.sendApiRes(res, tv.result);
      });
    } else util.sendApiRes(res, vds.result);
  } else util.sendApiRes(res, SetRes.headersRequired());
}

const getEuExpiryDatesList = (req, res) => {
  if (req.headers.ctpeuua) {
    const devInfo = JSON.parse(req.headers.ctpeuua);
    const vds = euCtrlVldns.euExpiryListVldn(req);
    if (vds.flag) {
      tokens.refreshToken(req.headers.ctpeuatoken, req.ip || devInfo.ip, res, (tData) => {
        const tv = euCtrlVldns.tokenVldn(tData);
        if (tv.flag) {
          euUsersSrvc.getEuExpiryDatesList(tData.tokenData, (resObj) => {
            const apiRes = { ...resObj, userObj: tData?.data };
            util.sendApiRes(res, apiRes);
          });
        } else util.sendApiRes(res, tv.result);
      });
    } else util.sendApiRes(res, vds.result);
  } else util.sendApiRes(res, SetRes.headersRequired());
}

const postEuLeadTempCount = (req, res) => {
  const vds = euCtrlVldns.temCountVldn(req);
  if (vds.flag) {
    const devInfo = JSON.parse(req.headers.ctpeuua);
    tokens.refreshToken(req.headers.ctpeuatoken, req.ip || devInfo.ip, res, (tData) => {
      const tv = euCtrlVldns.tokenVldn(tData);
      if (tv.flag) {
        euUsersSrvc.postEuLeadTempCount(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else {
        util.sendApiRes(res, tv.result);
      }
    });
  } else {
    util.sendApiRes(res, vds.result);
  }
}

module.exports = {
  apiServerStatus, getEuUserLeadView, putEuStatusUpdate, postEuExpCreate, postEuExpryDateUpdate, getEuExpiryDatesList,
  postEuLeadTempCount
};
