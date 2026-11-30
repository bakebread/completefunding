/* Independent, fail-closed contact form. No animation dependency. */
(()=>{"use strict";
const f=document.getElementById("enquiry");if(!f)return;
const button=f.querySelector('button[type="submit"]'),status=document.getElementById("enquiry-status"),label=document.getElementById("enquiry-submit-label");
const types=new Set(["Car loan","Boat loan","Truck finance","Motorbike loan","Personal loan","Business loan"]);
const control=/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u;
const field=n=>f.elements.namedItem(n),api=f.dataset.submitMode==="api";
let busy=false;
if(api)label.textContent="Send enquiry";
function validate(){
 const name=field("name").value.trim(),phone=field("phone").value.trim(),email=field("email").value.trim(),type=field("type").value,website=field("website").value;
 const checks=[[field("name"),name.length>0&&name.length<=100&&!control.test(name)],[field("phone"),phone.length<=32&&/^\+?[0-9 ()-]+$/.test(phone)&&phone.replace(/\D/g,"").length>=7&&phone.replace(/\D/g,"").length<=15&&!control.test(phone)],[field("email"),email.length>0&&email.length<=254&&field("email").validity.valid&&!control.test(email)]];
 let invalid=null;for(const [el,ok] of checks){el.classList.toggle("is-invalid",!ok);if(ok)el.removeAttribute("aria-invalid");else{el.setAttribute("aria-invalid","true");invalid??=el;}}
 if(invalid||!types.has(type)||website){status.textContent="Please check your contact details and finance type.";invalid?.focus();return null;}
 return {name,phone,email,type,website};
}
f.addEventListener("submit",async e=>{e.preventDefault();if(busy)return;const data=validate();if(!data)return;
 if(!api){const body=["Name: "+data.name,"Phone: "+data.phone,"Email: "+data.email,"Finance type: "+data.type].join("\r\n");const url="mailto:applications@completefunding.com.au?subject="+encodeURIComponent("Finance enquiry: "+data.type)+"&body="+encodeURIComponent(body);if(url.length>4000){status.textContent="Please shorten your details or call us.";return;}status.textContent="Review the message in your email app before sending it.";location.href=url;return;}
 busy=true;button.disabled=true;f.setAttribute("aria-busy","true");status.textContent="Sending your enquiry...";
 try{const res=await fetch("/api/enquiry",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data),credentials:"omit",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(15000)});
 if(!res.ok){status.textContent=res.status===429?"Please wait before trying again.":"We could not send your enquiry. Please try again or call 1300 008 618.";return;}
 f.reset();status.textContent="Your enquiry has been sent. Our team will be in touch.";
 }catch{status.textContent="We could not confirm delivery. Please call 1300 008 618 if you need assistance.";}
 finally{busy=false;button.disabled=false;f.removeAttribute("aria-busy");}
});button.disabled=false;
})();