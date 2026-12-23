/* BrewOS (c) 2026 Daksh Bisht — theme init (external so CSP script-src can stay 'self' only).
   v8: one-time migration — first v8 load is ALWAYS light sunset, ignoring every
   older saved theme; dark only after an explicit toggle, saved under brewOSThemeV8. */
try{
 var mig=localStorage.getItem("brewOSThemeV8Migrated");
 if(mig!=="1"){
  document.documentElement.dataset.theme="light";
  localStorage.setItem("brewOSThemeV8","sunset");
  localStorage.setItem("brewOSThemeV8Migrated","1");
 }else{
  document.documentElement.dataset.theme=localStorage.getItem("brewOSThemeV8")==="night"?"dark":"light";
 }
}catch(e){document.documentElement.dataset.theme="light"}
