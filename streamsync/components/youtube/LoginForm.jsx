

'use client';
import axios from 'axios';
import {useState,useEffect} from 'react';
import {useTheme} from 'next-themes';
import {getTheme} from '../lib/themeLogic';

export default function LoginForm(){
 const [state,setState]=useState('Kerala');
 const [email,setEmail]=useState('');
 const [phone,setPhone]=useState('');
 const [otp,setOtp]=useState('');
 const {setTheme}=useTheme();

 useEffect(()=>{
   setTheme(getTheme(state));
 },[state]);

 const sendOtp = async()=>{
   await axios.post('http://localhost:5000/api/send-otp',{email,phone,state});
   alert('OTP Sent');
 }

 const verifyOtp = async()=>{
   await axios.post('http://localhost:5000/api/verify-otp',{email,phone,otp});
   alert('Verified');
 }

 return (
  <div>
   <input placeholder='State' onChange={e=>setState(e.target.value)} />
   <input placeholder='Email' onChange={e=>setEmail(e.target.value)} />
   <input placeholder='Phone' onChange={e=>setPhone(e.target.value)} />
   <button onClick={sendOtp}>Send OTP</button>
   <input placeholder='OTP' onChange={e=>setOtp(e.target.value)} />
   <button onClick={verifyOtp}>Verify OTP</button>
  </div>
 )
}