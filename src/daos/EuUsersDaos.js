/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');

const B2BEuLeads = require('../schemas/B2BEuLeads');
const B2bEndUsersExprtns = require('../schemas/B2bEndUsersExprtns');
const B2BEndUsers = require('../schemas/B2BEndUsers');
const b2bEUsersAm = require('../schemas/B2BEndUsersAm');
const b2bEUsersAz = require('../schemas/B2BEndUsersAz');
const b2bEUsersBm = require('../schemas/B2BEndUsersBm');
const b2bEUsersBz = require('../schemas/B2BEndUsersBz');
const b2bEUsersC = require('../schemas/B2BEndUsersC');
const b2bEUsersD = require('../schemas/B2BEndUsersD');
const b2bEUsersE = require('../schemas/B2BEndUsersE');
const b2bEUsersF = require('../schemas/B2BEndUsersF');
const b2bEUsersG = require('../schemas/B2BEndUsersG');
const b2bEUsersH = require('../schemas/B2BEndUsersH');
const b2bEUsersIquvxyz = require('../schemas/B2BEndUsersIquvxyz');
const b2bEUsersJm = require('../schemas/B2BEndUsersJm');
const b2bEUsersJz = require('../schemas/B2BEndUsersJz');
const b2bEUsersKm = require('../schemas/B2BEndUsersKm');
const b2bEUsersKz = require('../schemas/B2BEndUsersKz');
const b2bEUsersL = require('../schemas/B2BEndUsersL');
const b2bEUsersMm = require('../schemas/B2BEndUsersMm');
const b2bEUsersMz = require('../schemas/B2BEndUsersMz');
const b2bEUsersNo = require('../schemas/B2BEndUsersNo');
const b2bEUsersP = require('../schemas/B2BEndUsersP');
const b2bEUsersR = require('../schemas/B2BEndUsersR');
const b2bEUsersSm = require('../schemas/B2BEndUsersSm');
const b2bEUsersSz = require('../schemas/B2BEndUsersSz');
const b2bEUsersT = require('../schemas/B2BEndUsersT');
const b2bEUsersW = require('../schemas/B2BEndUsersW');
const b2bEUsersNum = require('../schemas/B2BEndUsersNum');
const eiArr = [b2bEUsersAm, b2bEUsersAz, b2bEUsersBm, b2bEUsersBz, b2bEUsersC, b2bEUsersD, b2bEUsersE, b2bEUsersF, b2bEUsersG, b2bEUsersH, b2bEUsersIquvxyz, b2bEUsersJm, b2bEUsersJz, b2bEUsersKm, b2bEUsersKz, b2bEUsersL, b2bEUsersMm, b2bEUsersMz, b2bEUsersNo, b2bEUsersP, b2bEUsersR, b2bEUsersSm, b2bEUsersSz, b2bEUsersT, b2bEUsersW, b2bEUsersNum];

const getLeadsList = (query, callback) => {
  B2BEuLeads.find(query).then((resObj) => {
    if (resObj && resObj.length) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nD = SetRes.noData([]);
      callback(nD);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/EuUsersDaos.js, at getLeadsList:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

const getEuUserLeadView = (query, callback) => {
  B2BEuLeads.findOne(query).sort({cDtStr: -1}).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nD = SetRes.noData({});
      callback(nD);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/EuUsersDaos.js, at getEuUserLeadView:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
};

const commonCreateFunc = (createObj, callback) => {
  createObj.save().then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const sf = SetRes.createFailed({});
      callback(sf);
    }
  }).catch((error) => {
      logger.error('Un-known Error in daos/EuUsersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.unKnownErr({});
      callback(err);
  });
}

const putEuUpdate = (query, updateObj, callback) => {
  B2BEndUsers.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nD = SetRes.noData({});
      callback(nD);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/EuUsersDaos.js, at putEuUpdate:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const eUserUpdateByEId = (query, updateObj, uc, callback) => {
  eiArr[uc].findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.successRes(resObj);
      callback(resMsg);
    } else {
      const uf = SetRes.updateFailed();
      callback(uf);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/EuUsersDaos.js.js at eUserUpdateByEId: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  });
}

const putEuLeadUpdate = (query, updateObj, callback) => {
  B2BEuLeads.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nD = SetRes.noData({});
      callback(nD);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/EuUsersDaos.js, at putEuLeadUpdate:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const postEuExpryDateUpdate = (query, updateObj, callback) => {
  B2bEndUsersExprtns.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nD = SetRes.noData({});
      callback(nD);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/EuUsersDaos.js, at postEuExpryDateUpdate:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const getEndUsrLfcList = (query, callback) => {
  B2bEndUsersExprtns.find(query).sort({expDtStr: -1}).then((resObj) => {
    if (resObj && resObj.length) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nD = SetRes.noData([]);
      callback(nD);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/EuUsersDaos.js, at getEndUsrLfcList:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

const getEuExpirationsListByAggQry = (query, callback) => {
  B2bEndUsersExprtns.aggregate(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at getEuExpirationsListByAggQry:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

const updateManyExpData = (query, upObj, callback) => {
  B2bEndUsersExprtns.updateMany(query, upObj).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at updateManyExpData:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

module.exports = {
  getLeadsList, getEuUserLeadView, commonCreateFunc, putEuUpdate, eUserUpdateByEId, putEuLeadUpdate, postEuExpryDateUpdate,
  getEndUsrLfcList, getEuExpirationsListByAggQry, updateManyExpData
};