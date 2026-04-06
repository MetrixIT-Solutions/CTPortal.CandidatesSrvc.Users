/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const sRes = require('../../SetRes');

const tokenVldn = (tData) => {
  if (!tData) {
    const result = sRes.tokenInvalid();
    return { flag: false, result };
  } else if (tData.isExpired) {
    const result = sRes.tokenExpired();
    return { flag: false, result };
  } else if (!tData.tokenData) {
    const result = sRes.tokenSsnErr();
    return { flag: false, result };
  } else {
    return { flag: true, result: tData.tokenData };
  }
}

const ntfcCtrVldn = (req) => {      
 const data = prfBodyValidation(req.body); 
  if (!data) {
    const rf = sRes.mandatory();
    return { flag: false, result: rf };
  } else {
    return { flag: true };
  }
}


const getB2bNtfcListVldn = (req) => {      
  if (!req.headers.ctpeuatoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    return { flag: true };
  }
}

const PutB2bNtfcUpdtVldn = (req) => {
  const reqBody = req.body;  
  if (!req.headers.ctpeuatoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!reqBody.ntfc) {
      const rf = sRes.mandatory();
      return { flag: false, result: rf };
    } else {
      return { flag: true };
    }
  }
}

module.exports = {
  tokenVldn, ntfcCtrVldn, getB2bNtfcListVldn, PutB2bNtfcUpdtVldn
}

const prfBodyValidation = (reqBody) => {    
  if(reqBody._id && reqBody.euName && reqBody.euRefID && reqBody.euPrimary){
    return true
  } else {
    return false;
  }
}

