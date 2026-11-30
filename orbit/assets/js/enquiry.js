/* Static GitHub Pages enquiry form. No network submission, storage or animation dependency. */
(()=>{"use strict";
const f=document.getElementById("enquiry");if(!f)return;
const button=f.querySelector('button[type="submit"]'),status=document.getElementById("enquiry-status");
const types=new Set(["Car loan","Boat loan","Truck finance","Motorbike loan","Personal loan","Business loan"]);
const control=/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/u;
const field=n=>f.elements.namedItem(n);
function validate(){
 const name=field("name").value.trim(),phone=field("phone").value.trim(),email=field("email").value.trim(),type=field("type").value;
 const digits=phone.replace(/\D/g,"");
 const checks=[[field("name"),name.length>0&&name.length<=100&&!control.test(name)],[field("phone"),phone.length<=32&&/^\+?[0-9 ()-]+$/.test(phone)&&digits.length>=7&&digits.length<=15&&!control.test(phone)],[field("email"),email.length>0&&email.length<=254&&field("email").validity.valid&&!control.test(email)]];
 let invalid=null;
 for(const [el,ok] of checks){el.classList.toggle("is-invalid",!ok);if(ok)el.removeAttribute("aria-invalid");else{el.setAttribute("aria-invalid","true");invalid??=el;}}
 if(invalid||!types.has(type)){status.textContent="Please check your contact details and finance type.";invalid?.focus();return null;}
 return {name,phone,email,type};
}
f.addEventListener("input",e=>{if(e.target instanceof HTMLInputElement){e.target.classList.remove("is-invalid");e.target.removeAttribute("aria-invalid");}});
f.addEventListener("submit",e=>{
 e.preventDefault();
 const data=validate();if(!data)return;
 // Recipient and subject category are fixed or allowlisted. User input goes only into the encoded message body.
 const body=["Name: "+data.name,"Phone: "+data.phone,"Email: "+data.email,"Finance type: "+data.type].join("\r\n");
 const url="mailto:applications@completefunding.com.au?subject="+encodeURIComponent("Finance enquiry: "+data.type)+"&body="+encodeURIComponent(body);
 if(url.length>4000){status.textContent="Please shorten your details or call us.";return;}
 status.textContent="Review and send the message in your email app. If it does not open, call 1300 008 618 or use the email address above.";
 location.href=url;
});
button.disabled=false;
})();