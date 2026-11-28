(function(){
  var t=document.querySelector(".nav-toggle"),n=document.getElementById("mainnav");
  if(!t||!n)return;
  t.addEventListener("click",function(){var o=n.classList.toggle("open");t.setAttribute("aria-expanded",o?"true":"false");t.setAttribute("aria-label",o?"Close menu":"Open menu");});
  n.querySelectorAll(".navgroup>button").forEach(function(b){b.addEventListener("click",function(){var o=b.parentNode.classList.toggle("open");b.setAttribute("aria-expanded",o?"true":"false");});});
})();
