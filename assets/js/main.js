
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
if(menu&&nav)menu.addEventListener("click",()=>nav.classList.toggle("open"));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
const topBtn=document.getElementById("toTop");
window.addEventListener("scroll",()=>{if(topBtn)topBtn.classList.toggle("show",window.scrollY>500)});
if(topBtn)topBtn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
const translations={
"Every Road Leads":"हर रास्ता ले जाता है","to a New Story.":"एक नई कहानी की ओर।",
"About":"हमारे बारे में","Our Fleet":"हमारी गाड़ियाँ","Packages":"पैकेज","Destinations":"डेस्टिनेशन","Gallery":"गैलरी","Contact":"संपर्क",
"Book Now ↗":"अभी बुक करें ↗","Plan Your Trip ↗":"अपनी यात्रा प्लान करें ↗","Explore Packages":"पैकेज देखें",
"Your Journey,":"आपकी यात्रा,","Our Commitment.":"हमारी जिम्मेदारी।","The Right Ride":"सही गाड़ी","for Every Road.":"हर सफर के लिए।",
"India Is Waiting.":"भारत आपका इंतज़ार कर रहा है।","Let's Explore.":"चलिए घूमते हैं।","Find Your Next":"अपनी अगली","Favourite Place.":"पसंदीदा जगह खोजें।",
"Moments From":"सफर के","the Road.":"कुछ यादगार पल।","Let's Plan":"चलिए प्लान करें","Your Journey.":"आपकी यात्रा।",
"We're Here to Help":"हम आपकी मदद के लिए","You Travel.":"यहाँ हैं।","Your Privacy":"आपकी गोपनीयता","Matters.":"हमारे लिए ज़रूरी है।",
"Clear Terms.":"स्पष्ट शर्तें।","Better Journeys.":"बेहतर सफर।"
};
let hindi=false;
const langBtn=document.getElementById("langToggle");
if(langBtn)langBtn.addEventListener("click",()=>{
  hindi=!hindi;langBtn.textContent=hindi?"English":"हिंदी";
  document.querySelectorAll("[data-hi]").forEach(el=>{el.textContent=hindi?el.dataset.hi:el.dataset.en});
  document.querySelectorAll("h1,h2").forEach(el=>{if(!el.dataset.original)el.dataset.original=el.innerHTML;
    if(hindi){let t=el.textContent.trim();if(translations[t])el.textContent=translations[t]}
    else if(el.dataset.original)el.innerHTML=el.dataset.original;
  });
});
function sendWhatsApp(form,kind){
  const data=new FormData(form),v=Object.fromEntries(data.entries());
  let msg=kind==="booking"
  ?`Kantaliya Tour & Travels - Booking Enquiry\nName: ${v.name}\nPhone: ${v.phone}\nPickup: ${v.pickup}\nDestination: ${v.destination}\nTravel Date: ${v.date}\nVehicle: ${v.vehicle}\nPassengers: ${v.passengers}`
  :`Kantaliya Tour & Travels - Contact Enquiry\nName: ${v.name}\nPhone: ${v.phone}\nMessage: ${v.message}`;
  window.open("https://wa.me/919829699517?text="+encodeURIComponent(msg),"_blank");
}
const bf=document.getElementById("bookingForm");if(bf)bf.addEventListener("submit",e=>{e.preventDefault();sendWhatsApp(bf,"booking")});
const cf=document.getElementById("contactForm");if(cf)cf.addEventListener("submit",e=>{e.preventDefault();sendWhatsApp(cf,"contact")});
