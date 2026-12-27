/* Shared navigation and institutional quick links */
(function(){
  "use strict";
  var nestedPage = /\/(docencia|capg|contactos|eventos)\//i.test(location.pathname);
  var prefix = nestedPage ? "../" : "";
  var links = [
    ["Inicio","index.html"],
    ["El hospital","arnaldo.html"],
    ["Docencia","docencia/docencia.html"],
    ["Investigación","docencia/investigaciones.html"],
    ["Eventos","eventos/eventos.html"],
    ["Contacto","contactos/contactos.html"]
  ];
  window.MM_preloadImages = window.MM_preloadImages || function(){};
  window.MM_swapImage = window.MM_swapImage || function(){};
  window.MM_swapImgRestore = window.MM_swapImgRestore || function(){};
  function el(tag,cls,html){var n=document.createElement(tag);if(cls)n.className=cls;if(html!==undefined)n.innerHTML=html;return n;}
  function addShell(){
    if(document.querySelector(".site-header"))return;
    var header=el("header","site-header");
    var inner=el("div","site-header__inner");
    var brand=el("a","site-brand");
    brand.href=prefix+"index.html";
    brand.innerHTML='<span class="site-brand__mark" aria-hidden="true"><svg viewBox="0 0 48 48" width="29" height="29" fill="none"><path d="M20 7h8v13h13v8H28v13h-8V28H7v-8h13V7Z" fill="currentColor"/></svg></span><span><span class="site-brand__name">Hospital Arnaldo Milián Castro</span><span class="site-brand__sub">Clínico · Quirúrgico · Universitario</span></span>';
    inner.appendChild(brand);
    var nav=el("nav","site-nav");nav.setAttribute("aria-label","Navegación principal");
    links.forEach(function(item){var a=el("a","",item[0]);a.href=prefix+item[1];if(location.pathname.endsWith("/"+item[1])||(item[1]==="index.html"&&location.pathname.endsWith("/")))a.setAttribute("aria-current","page");nav.appendChild(a);});
    var mail=el("a","site-nav__external","Correo institucional");mail.href="https://webmail.sld.cu";mail.target="_blank";mail.rel="noopener noreferrer";nav.appendChild(mail);
    inner.appendChild(nav);header.appendChild(inner);
    var quick=el("div","site-quickbar");var qi=el("div","site-quickbar__inner");
    qi.innerHTML='<span>Accesos institucionales</span><a href="http://172.16.1.8" target="_blank" rel="noopener noreferrer">IMEDIG · Imágenes médicas</a><a href="http://172.16.1.9/xavia.web/Account/Login.aspx?ReturnUrl=%2fxavia.web%2f" target="_blank" rel="noopener noreferrer">XAVIA · Imágenes médicas</a><a href="https://webmail.sld.cu" target="_blank" rel="noopener noreferrer">Webmail SLD</a>';
    quick.appendChild(qi);document.body.insertBefore(quick,document.body.firstChild);document.body.insertBefore(header,document.body.firstChild);
  }
  function normalizeLegacy(){
    document.querySelectorAll("a").forEach(function(a){
      var label=(a.textContent||"").trim().toLowerCase();
      if(label==="correo"||/webmail\.sld\.cu/i.test(a.href)){a.href="https://webmail.sld.cu";a.target="_blank";a.rel="noopener noreferrer";}
    });
    document.querySelectorAll('img[src*="toplogo4"]').forEach(function(img){var row=img.closest("tr");if(row)row.classList.add("legacy-masthead");});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){addShell();normalizeLegacy();});
  else{addShell();normalizeLegacy();}
})();