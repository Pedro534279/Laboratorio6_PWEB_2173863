document.addEventListener("DOMContentLoaded",()=>{
  const tEl=document.getElementById('liveToast');
  if(tEl){new bootstrap.Toast(tEl).show()}
});