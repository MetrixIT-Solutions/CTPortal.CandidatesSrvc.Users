/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

var { v4: uuidv4 } = require('uuid');
const moment = require('moment');

const cs = require('../../services/CommonSrvc');
const { eUser, uType } = require('../../consts/EuUsersConsts.json');
const notifications = require('../../schemas/B2BNotfications');

const crtNtfcObj = (reqBody) => {  
  const curUtc = cs.currUTCObj();
  const setObj = setSubLoopNtfcObj(reqBody, curUtc);
  const setData = new notifications(setObj);
  return setData;
}

const getNtfcList = (tData) => {
  const date = moment.utc().subtract(8, 'days').format('YYYY-MM-DD') + ' 00:00:00';
  const query = {cUser: tData.iss, b2b: tData.b2b, delFlag: false, cDtStr: { $gte: date }};
  return query;
}

const ntfcUpdate = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { cUser: tData.iss, b2b: tData.b2b, delFlag: false };

  const updateObj = {
    nStatus: reqBody.ntfc,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };

  return { query, updateObj };
}

module.exports = {
  crtNtfcObj, getNtfcList, ntfcUpdate
};

const setSubLoopNtfcObj = (reqBody, curUtc) => {
  return {
    _id: uuidv4(),

    b2b: reqBody.b2b,
    b2bName: reqBody.b2bName,
    b2bCode: reqBody.b2bCode,
    org: reqBody.org,
    orgName: reqBody.orgName,
    orgCode: reqBody.orgCode,
    orgs: reqBody.orgs || [],

    user: reqBody.euUser,
    uName: reqBody.euName,
    uRefID: reqBody?.euRefID || '',
    uPrimary: reqBody.euPrimary,

    nTitle: reqBody.nTitle,
    nMessage: reqBody.nMessage,
    nStatus: 'Unread',
    nFrom: reqBody.nFrom,
    recordId: reqBody._id,

    cuType: uType,
    cUser: reqBody.cUser,
    cuName: reqBody.cuName,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: uType,
    uUser: reqBody.uUser,
    uuName: reqBody.uuName,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}