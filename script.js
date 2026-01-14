function toggleMenu(){
  document.getElementById("navMenu").classList.toggle("show");
}

function showType(id, btn){
  document.querySelectorAll('.rooms').forEach(r=>r.classList.remove('active'));
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

function rand(min,max){return Math.floor(Math.random()*(max-min+1))+min}
function rp(n){return "Rp "+n.toLocaleString("id-ID")+" / bulan"}

document.querySelectorAll("#t1 .harga").forEach(h=>h.textContent=rp(rand(500000,900000)));
document.querySelectorAll("#t2 .harga").forEach(h=>h.textContent=rp(rand(1000000,2000000)));
document.querySelectorAll("#t3 .harga").forEach(h=>h.textContent=rp(rand(3000000,4000000)));

document.querySelectorAll('.counter').forEach(counter=>{
  const target=+counter.dataset.target;
  let i=0;
  const step=target/40;
  const run=()=>{
    i+=step;
    if(i<target){counter.innerText=Math.floor(i);requestAnimationFrame(run);}
    else{counter.innerText=target+"+";}
  };
  run();
});
