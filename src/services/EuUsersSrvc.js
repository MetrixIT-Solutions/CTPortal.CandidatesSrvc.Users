/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const euUsersDaosImpl = require('../daos/daosimpls/EuUsersDaosImpl');
const euUsersDaos = require('../daos/EuUsersDaos');
const euUsersSrvcImpl = require('../services/srvcimpls/EuUsersSrvcImpl');
const apiCalls = require('../ApiCalls');

const getLeadsData = (type) => {
  const obj = euUsersDaosImpl.getLeadObj();
  euUsersDaos.getLeadsList(obj, (resObj) => {
   if(resObj.status == '200'){
    resObj.resData.result.forEach(item => euUsersSrvcImpl.sendMailForGoalCreate(item, type));
   }
  });
}

const getEuUserLeadView = (tData, callback) => {
  const query = euUsersDaosImpl.viewLeadByUserId(tData);
  euUsersDaos.getEuUserLeadView(query, callback);
}

const putEuStatusUpdate = (reqBody, tData, callback) => {
  const obj = euUsersDaosImpl.euStatusUpdate(reqBody, tData);
  euUsersDaos.putEuUpdate(obj.query, obj.upObj, (resObj) => {
    if (resObj.status == '200') {
      const ucNum = resObj.resData.result.ucNum;
      euUsersDaos.eUserUpdateByEId(obj.query, obj.upObj, ucNum, (resObj2) => { });
      const query1 = euUsersDaosImpl.viewLeadByUserId(tData);
      euUsersDaos.putEuLeadUpdate(query1, obj.upObj, (resObj3) => {
        if (resObj3.status == '200') {
          const data = Object.assign({}, resObj3.resData.result.toObject());
          const obj1 = euUsersDaosImpl.setLeadsLfcObj(data, tData);
          euUsersDaos.commonCreateFunc(obj1.leadLyfcObj, resObj4 => { });
          euUsersDaos.commonCreateFunc(obj1.leadStsLcsObj, resObj5 => { });
        }
      });
    }
  });
  callback(resObj)
}

const postEuExpCreate = (reqBody, tData, callback) => {
  const data = euUsersDaosImpl.endUsrExpData(reqBody, tData);
  euUsersDaos.commonCreateFunc(data.euExprtns, (resObj) => {
    if(resObj.status == '200') {
      const obj = euUsersDaosImpl.updateEuExpData(resObj.resData.result);
      euUsersDaos.updateManyExpData(obj.query, obj.upObj, (resObj) => {});
      euUsersDaos.commonCreateFunc(data.euExprtnsLc, (resLcObj) => {});
      (reqBody.type == 'WrkAuth' || reqBody.type == 'SSN') && euUsersSrvcImpl.sendMailToReporter(reqBody, resObj.resData.result, tData);
      const data1 = Object.assign({}, resObj.resData.result.toObject());
      const response =  reqBody.type == 'WrkAuth' ? {...data1, nTitle: 'Expirations Work Auth Created', nMessage: `New work authorisation has been submitted by ${data1.name}, please review.`, nFrom: 'Expirations' } : (reqBody.type == 'SSN' && {...data1, nTitle: 'Expiration SSN Created', nMessage: `New SSN has been submitted by ${data1.name}, please review.`, nFrom: 'Expirations'});
      (reqBody.type == 'WrkAuth' || reqBody.type == 'SSN') && apiCalls.notificationCreate(response,  (err, resData) =>{});
    }
    callback(resObj);
  });
}

const postEuExpryDateUpdate = (id, reqBody, tData, callback) => {
  const obj = euUsersDaosImpl.updateendUsrExpData(reqBody, id, tData);
  euUsersDaos.postEuExpryDateUpdate(obj.query, obj.upObj, (resObj) => {
    if(resObj.status === '200') {
      const data = Object.assign({}, resObj.resData.result.toObject());
      const euExprtnsLc = euUsersDaosImpl.setEuExprtnsLcData(data, tData);
      euUsersDaos.commonCreateFunc(euExprtnsLc, (resLcObj) => {});
      const response = data.type == 'WrkAuth' ? {...data, nTitle: 'Expirations Work Auth Update', nMessage: `Work authorisation submission has been resubmitted by ${data.name}, please review.`, nFrom: 'Expirations'} : (data.type == 'SSN' && {...data, nTitle: 'Expiration SSN Updated', nMessage: `SSN submission has been resubmitted by ${data.name}, please review.`, nFrom: 'Expirations'});
      (data.type == 'WrkAuth' || data.type == 'SSN') && apiCalls.notificationCreate(response,  (err, resData) =>{});
    }
    callback(resObj);
  });
}

const getEuExpiryDatesList = (tData, callback) => {
  euUsersSrvcImpl.getEuExprtnsListByUserWithAsync(tData, callback);
}

const postEuLeadTempCount = (reqBody, tData, callback) => {
  const qryObj = euUsersDaosImpl.setltCountObj(reqBody, tData);
  euUsersDaos.putEuLeadUpdate(qryObj.query, qryObj.updateObj, callback);
}

module.exports = {
  getLeadsData, getEuUserLeadView, putEuStatusUpdate, postEuExpCreate, getEuExpiryDatesList, postEuExpryDateUpdate,
  postEuLeadTempCount
}
