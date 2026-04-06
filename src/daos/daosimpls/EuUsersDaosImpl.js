/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

var {v4: uuidv4} = require('uuid');

const b2bEUExprtns = require('../../schemas/B2bEndUsersExprtns');
const b2bEUExprtnsLcs = require('../../schemas/B2bEndUsersExprtnsLcs');
const b2bEULeadsLcs = require('../../schemas/B2BEuLeadsLcs');
const b2bEULeadsStsLcs = require('../../schemas/B2BEuLeadsStsLcs');
const cs = require('../../services/CommonSrvc');
const { uType, inJobS } = require('../../consts/EuUsersConsts.json')

const getLeadObj = () => {
  return { delFlag: false, wStatus: inJobS }
}

const viewLeadByUserId = (tData) => {
  return { delFlag: false, euUser: tData.iss, b2b: tData.b2b }
}

const euStatusUpdate = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { delFlag: false, _id: tData.iss, b2b: tData.b2b }
  const upObj = {
    wStatus: reqBody.status,

    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  }
  return { query, upObj };
}

const setLeadsLfcObj = (lData, tData) => {
  const curUtc = cs.currUTCObj();
  const _id = uuidv4();
  const cDate = curUtc.currUTCDtTm;
  const cDtStr = curUtc.currUTCDtTmStr;
  const leadLyfcObj = new b2bEULeadsLcs({...lData, _id, lid: lData._id, cDate, cDtStr, cuType: uType, cUser: tData.iss, cuName: tData.fn + ' ' + tData.ln});
  const leadStsLcsObj = new b2bEULeadsStsLcs({...lData, _id, lid: lData._id, cDate, cDtStr, cuType: uType, cUser: tData.iss, cuName: tData.fn + ' ' + tData.ln});
  return { leadLyfcObj, leadStsLcsObj };
}

const endUsrExpData = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const data = {
    _id: uuidv4(),

    uid: tData.iss,
    b2b: tData.b2b,
    b2bName: tData.bn,
    b2bCode: tData.bc,

    org: tData.org,
    orgName: tData.on,
    orgCode: tData.oc,
    team: tData.ot,
    tName: tData.otn,
    tCode: tData.otc,
    teams: [tData.ot],
    tNames: [tData.otn],

    report: reqBody.report,
    rprtName: reqBody.rprtName,
    rprtPrimary: reqBody.rprtPrimary,
    pReports: reqBody.pReports,

    ua: reqBody.ua,

    name: tData.fn + ' ' + tData.ln,
    mobCcNum: tData.mn,
    emID: tData.eid,
    refUID: tData.uid,
    myPrimary: tData.mp,

    type: reqBody.type,
    newObj: reqBody.newObj,
    oldObj: reqBody.oldObj,

    strDtStr: reqBody.strDtStr,
    expDtStr: reqBody.expDtStr,
    searchStr: reqBody.searchStr,

    status: reqBody.status,

    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
  const euExprtns = new b2bEUExprtns(data);
  const euExprtnsLc = new b2bEUExprtnsLcs({...data, _id: uuidv4(), euExprtn: data._id});
  return {euExprtns, euExprtnsLc};
}

const getEndUsrLfcQuery = (tData, type) => {
  return { uid: tData.iss, type, delFlag: false, b2b: tData.b2b };
}

const updateendUsrExpData = (reqBody, _id, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { _id, uid: tData.iss, delFlag: false, b2b: tData.b2b };
  const upObj = {
    newObj: reqBody.newObj,
    oldObj: reqBody.oldObj,

    strDtStr: reqBody.strDtStr,
    expDtStr: reqBody.expDtStr,
    searchStr: reqBody.searchStr,

    uuType: uType, uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  }
  return {query, upObj};
}
const setEuExprtnsLcData = (data, tData) => {
  const curUtc = cs.currUTCObj();
  const eueLcObj = {
    ...data,
    _id: uuidv4(), euExprtn: data._id,

    cuType: uType, cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr
  };
  return new b2bEUExprtnsLcs(eueLcObj);
}

const setltCountObj = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { 'temp._id': reqBody.tempId, _id: reqBody.lid, delFlag: false, b2b: tData.b2b };
  const updateObj = {
    $set: {
      'temp.$.tdpCount': reqBody.tdpCount,
      'temp.$.tdaCount': reqBody.tdaCount,
      'temp.$.tdcCount': reqBody.tdcCount,
      uuType: uType,
      uUser: tData.iss,
      uuName: tData.fn + ' ' + tData.ln,
      uDate: curUtc.currUTCDtTm,
      uDtStr: curUtc.currUTCDtTmStr
    }
  };
  return {query, updateObj};
}

const getExpirationListByUser = (tData) => {
  const curUtc = cs.currUTCObj();
  const expDate = { expDtStr: {$gte: curUtc.currUTCDtTmStr} };
  return { uid: tData.iss, b2b: tData.b2b, delFlag: false, ...expDate };
}

const getExpirationListByAggQuery = (tData) => {
  return [
    {
      $match:
        { uid: tData.iss }
    },
    {
      $sort: { uDtStr: -1 }
    },
    {
      $group: {
        _id: "$type",
        latest: { $first: { "_id": "$_id", 'newObj': "$newObj", "cDtStr": "$cDtStr", "uDtStr": "$uDtStr", "type": "$type", "status": "$status" } }
      }
    }];
}

const updateEuExpData = (resData) => {
  const curUtc = cs.currUTCObj();
  const query = { _id: { $ne: resData._id }, uid: resData.uid, type: resData.type, b2b: resData.b2b, delFlag: false, isReSub: false };
  const upObj = {
    $set: {
      isReSub: true,
      uUser: resData.uUser,
      uuName: resData.uuName,
      uDate: curUtc.currUTCDtTm,
      uDtStr: curUtc.currUTCDtTmStr
    }
  }
  return { query, upObj }
}

module.exports = {
  getLeadObj, viewLeadByUserId, euStatusUpdate, setLeadsLfcObj, endUsrExpData, getEndUsrLfcQuery, updateendUsrExpData, setEuExprtnsLcData,
  setltCountObj, getExpirationListByUser, getExpirationListByAggQuery, updateEuExpData
};
