/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const config = require('config');
const moment = require('moment');
const async = require('async');

const mail = require('../../../config/mail');
const ApiCalls = require('../../ApiCalls');
const euUsersDaosImpl = require('../../daos/daosimpls/EuUsersDaosImpl');
const euUsersDaos = require('../../daos/EuUsersDaos');
const SetRes = require('../../SetRes');

const sendMailForGoalCreate = (resData, type) => {
  if (type == 'Monthly'){
    const month = new Date().toLocaleString('en-US', { month: 'short' });
    if (month == 'March' || month == 'September'){
      mailForGoals(resData, 'Quarterly');
    } else if (month == 'June' || month == 'December'){
      mailForGoals(resData, 'Quarterly');
      mailForGoals(resData, 'Half Yearly');
    } else {
      mailForGoals(resData, type);
    }
  } else {
    mailForGoals(resData, type);
  }
}

const sendMailToReporter = (reqBody, usrData, tData) => {
  const emID = reqBody.rprtPrimary.split(':');
  const email = emID?.length ? emID[1] : '';
  const name = tData.fn + ' ' + tData.ln ;
  const sub = reqBody.type == 'SSN' ? 'SSN Resubmission' : 'Work Authorisation Resubmission';
  const val = reqBody.type == 'SSN' ? 'SSN Details' : 'Work Authorisation Details';
  const mailSub = `CT Portal ${sub} - ${name}`;
  const subDate = moment(usrData.cDtStr).format('DD MMM, YYYY');
  const content = `
    <p>Dear ${reqBody.rprtName}</p>
    <p>We are pleased to inform you that, <i>${name}</i> has successfully Resubmitted ${val}.</p>
    <p><b> Here are the submission details:</b></p>

    <p><b>Candidate Name:</b> ${name}</p>
    <p><b>Submission Date:</b> ${subDate}</p>

    <p>Please review the form at your earliest convenience. Should you have any questions regarding this submission, feel free to reach out to ${name} directly.</p>
    <p>Thank you for your attention to this submission.</p>
    <p>Best Regards</p>
    <p><b>${tData.on || tData.bn}</b></p>
  `;

  const body = { org: tData.org, b2b: tData.b2b};
  ApiCalls.getSmtpDetails(body, (err, resObj) => {
    if (resObj && resObj.status == '200') {
      const data = resObj.resData.result;
      if(data.smtp && data.smtpPort && data.senderMail && data.senderMailPswd && data.from){
        const smtpData = { service: data.service, host: data.smtp, port: data.smtpPort, user: data.senderMail, pass: data.senderMailPswd, from: data.from };
        mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
      } else {
        const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: 'NoReply<noreply@ctportal.ai>' }
        mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
      }
    } else {
      const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: 'NoReply<noreply@ctportal.ai>' }
      mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
    }
  });
}

const getEuExprtnsListByUserWithAsync = (tData, callback) => {
  async.parallel([
    function (cb1) {
      const query = euUsersDaosImpl.getExpirationListByUser(tData);
      euUsersDaos.getEndUsrLfcList(query, (resObj1) => {
        cb1(null, resObj1.resData.result);
      });
    },
    function (cb2) {
      const query = euUsersDaosImpl.getExpirationListByAggQuery(tData);
     euUsersDaos.getEuExpirationsListByAggQry(query, (resObj2) => {
        cb2(null, resObj2.resData.result);
      });
    }
  ], function (err, result) {
    if (err) {
      logger.error('There was an Un-known Error occured in daos/B2bEuExpSrvcImpl.js' + 'at getB2PetitionsListWithAsync:' + err);
    }
    let resArr = {}
    if (result) {
      const expTotalList = result[0].length ? result[0] : [];
      const expLatestList = result[1].length  ? result[1] : [];
      resArr = {expTotalList, expLatestList};
      callback(SetRes.successRes(resArr));
    } else {
       callback(SetRes.noData(resArr));
    }
  });
}

module.exports = {
  sendMailForGoalCreate, sendMailToReporter, getEuExprtnsListByUserWithAsync
};

const mailForGoals = (resData, type) => {
  const email = resData.euEmID;
  const mailSub = `Set Your ${type} Goal and Stay on Track!`;
  const name = resData.euName;
  const content = `
    <p>Dear ${name},</p>
    <p>Hope you're doing well!</p>
    <p>As part of our continuous development process, it's time to set your ${type} Goal.Setting clear goals helps you stay focused, motivated, and aligned with your progress journey.</p>
    <p>Please take a few minutes to define your goal by logging into your portal.</p>
    <p>Need help? Feel free to reach out if you’d like guidance on setting a SMART (Specific, Measurable, Achievable, Relevant, Time-bound) goal..</p>
    <p>Looking forward to seeing your progress!</p>
     Best Regards<br /><b>${resData.orgName}</b>
  `;
  const body = { org: resData.org, b2b: resData.b2b };
  ApiCalls.getSmtpDetails(body, (err, resObj) => {
    if (resObj && resObj.status == '200') {
      const data = resObj.resData.result;
      if (data.smtp && data.smtpPort && data.senderMail && data.senderMailPswd && data.from) {
        const smtpData = { service: data.service, host: data.smtp, port: data.smtpPort, user: data.senderMail, pass: data.senderMailPswd, from: data.from };
        mail.sendEMail(email, mailSub, content, smtpData, (resObj) => { });
      } else {
        const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
        mail.sendEMail(email, mailSub, content, smtpData, (resObj) => { });
      }
    } else {
      const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
      mail.sendEMail(email, mailSub, content, smtpData, (resObj) => { });
    }
  });
}