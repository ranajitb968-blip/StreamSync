

// import express from 'express';
// import {login, updateprofile } from '../controllers/auth.js';

// const router = express.Router();
// router.post('/login', login);
// router.patch('/update/:id', updateprofile);

// // this is opt based code 
// const express = require('express');
// const router = express.Router();
// const otpGenerator = require('otp-generator');
// const nodemailer = require('nodemailer');
// const twilio = require('twilio');
// const southStates = require('../utils/southStates');
// const store = require('../utils/otpStore');

// const sms = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH);

// const transporter = nodemailer.createTransport({
//  service:'gmail',
//  auth:{
//    user:process.env.EMAIL_USER,
//    pass:process.env.EMAIL_PASS
//  }
// });

// router.post('/send-otp', async(req,res)=>{
//  const {email, phone, state} = req.body;
//  const otp = otpGenerator.generate(6,{upperCaseAlphabets:false,specialChars:false});
//  store[email || phone] = otp;

//  if(southStates.includes(state)){
//    await transporter.sendMail({
//      from:process.env.EMAIL_USER,
//      to:email,
//      subject:'Your OTP',
//      text:`OTP is ${otp}`
//    });
//    return res.json({msg:'Email OTP sent'});
//  }

//  await sms.messages.create({
//    body:`OTP is ${otp}`,
//    from:process.env.TWILIO_PHONE,
//    to:phone
//  });

//  res.json({msg:'SMS OTP sent'});
// });

// router.post('/verify-otp',(req,res)=>{
//  const {email, phone, otp} = req.body;
//  const key = email || phone;
//  if(store[key] === otp){
//    delete store[key];
//    return res.json({msg:'Verified'});
//  }
//  res.status(400).json({msg:'Wrong OTP'});
// });

// module.exports = router;






import express from "express";
import otpGenerator from "otp-generator";
import nodemailer from "nodemailer";
import twilio from "twilio";

import { login, updateprofile } from "../controllers/auth.js";
import southStates from "../utils/southStates.js";
import store from "../utils/otpStore.js";

const router = express.Router();

/* ===============================
   Existing Routes
================================= */
router.post("/login", login);
router.patch("/update/:id", updateprofile);

/* ===============================
   Twilio Setup
================================= */
const sms = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH
);

/* ===============================
   Gmail Setup
================================= */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/* ===============================
   Send OTP Route
================================= */
router.post("/send-otp", async (req, res) => {
  try {
    const { email, phone, state } = req.body;

    const otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });

    const key = email || phone;
    store[key] = otp;

    /* South India => Email OTP */
    if (southStates.includes(state)) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Your OTP Code",
        text: `Your OTP is ${otp}`,
      });

      return res.status(200).json({
        success: true,
        msg: "Email OTP sent successfully",
      });
    }

    /* Other States => Mobile OTP */
    await sms.messages.create({
      body: `Your OTP is ${otp}`,
      from: process.env.TWILIO_PHONE,
      to: phone,
    });

    res.status(200).json({
      success: true,
      msg: "SMS OTP sent successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
});

/* ===============================
   Verify OTP Route
================================= */
router.post("/verify-otp", (req, res) => {
  try {
    const { email, phone, otp } = req.body;

    const key = email || phone;

    if (store[key] === otp) {
      delete store[key];

      return res.status(200).json({
        success: true,
        msg: "OTP Verified Successfully",
      });
    }

    res.status(400).json({
      success: false,
      msg: "Invalid OTP",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
});

export default router;

