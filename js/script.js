
document.addEventListener("DOMContentLoaded",()=>{
  const form=document.querySelector("form");
  if(form){
    form.addEventListener("submit",e=>{
      e.preventDefault();
      alert("Your message has been sent successfully.");
      form.reset();
    });
  }
  // mobile nav toggle
  const toggle = document.querySelector('.menu-toggle');
  const navUL = document.querySelector('nav ul');
  if(toggle && navUL){
    toggle.addEventListener('click',()=>{
      navUL.classList.toggle('show');
    });
  }

  // language switch
  const enEls = document.querySelectorAll('.lang.en');
  const arEls = document.querySelectorAll('.lang.ar');
  function setLang(lang){
    // show/hide language spans
    if(lang==='ar'){
      document.documentElement.setAttribute('dir','rtl');
      enEls.forEach(e=>e.style.display='none');
      arEls.forEach(e=>{e.style.display='inline'; e.dir='rtl';});
      localStorage.setItem('lang','ar');
    } else {
      document.documentElement.setAttribute('dir','ltr');
      arEls.forEach(e=>e.style.display='none');
      enEls.forEach(e=>{e.style.display='inline'; e.dir='';});
      localStorage.setItem('lang','en');
    }
    // translate inputs, textareas and select options that carry data attributes
    document.querySelectorAll('[data-en][data-ar]').forEach(el=>{
      if(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA'){
        el.placeholder = lang==='ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      } else if(el.tagName === 'OPTION'){
        el.textContent = lang==='ar' ? el.getAttribute('data-ar') : el.getAttribute('data-en');
      }
    });
    // update document title based on page
    const page = window.location.pathname.split('/').pop() || 'index.html';
    const titles = {
      'index.html': {en:'petty pet', ar:'فندق الحيوانات الأليفة'},
      'facilities.html': {en:'Our Facilities', ar:'مرافقنا'},
      'packages.html': {en:'Packages', ar:'الباقات'},
      'gallery.html': {en:'Gallery', ar:'معرض الصور'},
      'about.html': {en:'About Us', ar:'من نحن'},
      'contact.html': {en:'Contact', ar:'اتصل بنا'},
      'premium.html': {en:'Premium Package', ar:'الباقة الممتازة'},
      'classic.html': {en:'Classic Package', ar:'الباقة الكلاسيكية'},
      'day.html': {en:'Day Package', ar:'باقة اليوم'},
      'grooming.html': {en:'Grooming Salon', ar:'صالون التجميل'},
      'rooms.html': {en:'Luxury Rooms', ar:'غرف فاخرة'},
      'transport.html': {en:'Transport Service', ar:'خدمة النقل'},
      'outdoor.html': {en:'Outdoor Fields', ar:'ملاعب خارجية'},
      'vet.html': {en:'Veterinary Care', ar:'رعاية بيطرية'},
      'walks.html': {en:'Forest Walks', ar:'تنزهات في الغابة'}
    };
    if(titles[page]){
      document.title = titles[page][lang];
    }
  }
  const saved = localStorage.getItem('lang') || (navigator.language.startsWith('ar') ? 'ar' : 'en');
  setLang(saved);

  // highlight active link
  const links = document.querySelectorAll('nav a');
  const current = window.location.pathname.split('/').pop();
  links.forEach(link=>{
    if(link.getAttribute('href')===current){
      link.classList.add('active');
    }
  });

  // scroll to booking form when anchor used
  if(window.location.hash === '#booking'){
    const form = document.getElementById('booking');
    if(form){
      form.scrollIntoView({behavior:'smooth'});
    }
  }

  // fill service field from query param
  const params = new URLSearchParams(window.location.search);
  const svc = params.get('service');
  if(svc){
    const serviceInput = document.getElementById('service');
    if(serviceInput){
      serviceInput.value = svc;
    }
  }

  // map for contact page
  if (document.getElementById('map')) {
    fetch('https://api.ipgeolocation.io/ipgeo?apiKey=4c34c238b2684944b4fecf3afc0ef679')
      .then(response => response.json())
      .then(data => {
        const lat = parseFloat(data.latitude);
        const lng = parseFloat(data.longitude);
        const map = L.map('map').setView([lat, lng], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap contributors'
        }).addTo(map);
        L.marker([lat, lng]).addTo(map)
          .bindPopup('Your Location')
          .openPopup();
      })
      .catch(error => console.error('Error fetching location:', error));
  }
});
