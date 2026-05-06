
"use client";
export function getTheme(state){
 const south = ['Tamil Nadu','Kerala','Karnataka','Andhra Pradesh','Telangana'];
 const now = new Date();
 const hour = Number(new Intl.DateTimeFormat('en-US',{
   hour:'numeric',
   hour12:false,
   timeZone:'Asia/Kolkata'
 }).format(now));

 if(hour >=10 && hour <12 && south.includes(state)) return 'light';
 return 'dark';
}