(() => {
  const canvas = document.getElementById("fireworks");
  const ctx = canvas.getContext("2d");
  let width, height, particles = [], rockets = [], lastLaunch = 0;
  const colors = ["#f8d98b", "#e9b84f", "#fff0bd", "#c58b32", "#f4eee0"];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px"; canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize); resize();

  function launch(x = Math.random() * width, targetY = height * (.15 + Math.random() * .42)) {
    rockets.push({x, y:height + 5, targetY, vx:(Math.random()-.5)*1.4, color:colors[Math.floor(Math.random()*colors.length)], speed:5+Math.random()*2});
  }
  function burst(x,y,color) {
    const count = 65 + Math.floor(Math.random()*45);
    for(let i=0;i<count;i++){
      const a = Math.PI*2*i/count + Math.random()*.08;
      const speed = 1.1 + Math.random()*4.2;
      particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:55+Math.random()*35,max:90,size:1+Math.random()*2.1,color,gravity:.035,drag:.985});
    }
    // A few tiny glitter sparks around the main burst
    for(let i=0;i<22;i++){
      const a=Math.random()*Math.PI*2,s=2+Math.random()*5;
      particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:25+Math.random()*25,max:50,size:1,color:"#fff4cf",gravity:.025,drag:.97});
    }
  }
  function animate(now) {
    ctx.clearRect(0,0,width,height);
    if(!reducedMotion && now-lastLaunch>850){launch();lastLaunch=now;}
    rockets = rockets.filter(r=>{
      r.x+=r.vx; r.y-=r.speed;
      ctx.beginPath();ctx.arc(r.x,r.y,2,0,Math.PI*2);ctx.fillStyle=r.color;ctx.fill();
      ctx.beginPath();ctx.moveTo(r.x,r.y+9);ctx.lineTo(r.x-r.vx*2,r.y+22);ctx.strokeStyle=r.color;ctx.globalAlpha=.35;ctx.stroke();ctx.globalAlpha=1;
      if(r.y<=r.targetY){burst(r.x,r.y,r.color);return false;} return true;
    });
    particles = particles.filter(p=>{
      p.vx*=p.drag;p.vy=p.vy*p.drag+p.gravity;p.x+=p.vx;p.y+=p.vy;p.life--;
      const alpha=Math.max(0,p.life/p.max);
      ctx.globalAlpha=alpha;ctx.fillStyle=p.color;ctx.shadowBlur=10;ctx.shadowColor=p.color;
      ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();
      ctx.shadowBlur=0;ctx.globalAlpha=1;
      return p.life>0;
    });
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);

  function celebrationBurst() {
    for(let i=0;i<7;i++) setTimeout(()=>launch(width*(.12+Math.random()*.76),height*(.16+Math.random()*.35)),i*170);
  }
  setTimeout(celebrationBurst,500);

  // Countdown to midnight at the start of 2027, using the visitor's local time.
  const target = new Date(2027,0,1,0,0,0).getTime();
  const fields = ["days","hours","minutes","seconds"].map(id=>document.getElementById(id));
  function updateCountdown(){
    const remaining=Math.max(0,target-Date.now());
    const values=[Math.floor(remaining/86400000),Math.floor(remaining/3600000)%24,Math.floor(remaining/60000)%60,Math.floor(remaining/1000)%60];
    fields.forEach((el,i)=>el.textContent=String(values[i]).padStart(2,"0"));
    if(remaining===0) document.querySelector(".welcome").textContent="The new year is here. Let the magic begin.";
  }
  updateCountdown();setInterval(updateCountdown,1000);

  // Personalized wish: local-only, no name is sent or stored.
  const form=document.getElementById("wishForm");
  const nameInput=document.getElementById("visitorName");
  const wishBox=document.getElementById("personalWish");
  const wishTitle=document.getElementById("wishTitle");
  const wishMessage=document.getElementById("wishMessage");
  const editName=document.getElementById("editName");
  const wishes=[
    "May 2027 bring you beautiful surprises, brave new beginnings and countless reasons to smile. Keep shining and never stop believing in the magic of your dreams.",
    "May every step you take this year lead you closer to happiness, meaningful memories and the life you imagine. Your brightest chapter is waiting.",
    "Here's to fresh opportunities, genuine connections and little moments that become big memories. May your heart stay hopeful and your dreams stay limitless."
  ];
  form.addEventListener("submit",e=>{
    e.preventDefault();
    const name=nameInput.value.trim().replace(/\s+/g," ");
    if(!name){nameInput.focus();return;}
    wishTitle.textContent="Dear "+name+",";
    wishMessage.textContent=wishes[Math.floor(Math.random()*wishes.length)];
    form.hidden=true;wishBox.hidden=false;
    wishBox.scrollIntoView({behavior:"smooth",block:"nearest"});
    celebrationBurst();
  });
  editName.addEventListener("click",()=>{wishBox.hidden=true;form.hidden=false;nameInput.focus();});

  // A small original celebratory synth loop generated in the browser.
  // Browsers require a tap before audio can start.
  let audioContext=null, musicTimer=null, musicOn=false, noteIndex=0;
  const toggle=document.getElementById("musicToggle"), label=document.getElementById("musicLabel");
  const melody=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5,880,783.99,659.25,587.33];
  function playNote(){
    if(!musicOn||!audioContext)return;
    const now=audioContext.currentTime, freq=melody[noteIndex%melody.length];noteIndex++;
    const osc=audioContext.createOscillator(),gain=audioContext.createGain();
    osc.type="sine";osc.frequency.setValueAtTime(freq,now);
    gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.055,now+.035);gain.gain.exponentialRampToValueAtTime(.0001,now+.48);
    osc.connect(gain);gain.connect(audioContext.destination);osc.start(now);osc.stop(now+.5);
    if(noteIndex%4===0){
      const bass=audioContext.createOscillator(),bg=audioContext.createGain();
      bass.type="triangle";bass.frequency.value=freq/2;bg.gain.setValueAtTime(.0001,now);bg.gain.exponentialRampToValueAtTime(.018,now+.04);bg.gain.exponentialRampToValueAtTime(.0001,now+.6);
      bass.connect(bg);bg.connect(audioContext.destination);bass.start(now);bass.stop(now+.62);
    }
  }
  async function toggleMusic(){
    try{
      if(!audioContext) audioContext=new (window.AudioContext||window.webkitAudioContext)();
      if(audioContext.state==="suspended") await audioContext.resume();
      musicOn=!musicOn;
      if(musicOn){playNote();musicTimer=setInterval(playNote,360);label.textContent="MUSIC: ON";toggle.setAttribute("aria-pressed","true");}
      else{clearInterval(musicTimer);label.textContent="MUSIC: OFF";toggle.setAttribute("aria-pressed","false");}
    }catch(err){label.textContent="AUDIO UNAVAILABLE";}
  }
  toggle.addEventListener("click",toggleMusic);
  document.getElementById("celebrateAgain").addEventListener("click",()=>{celebrationBurst();window.scrollTo({top:0,behavior:"smooth"});});
})();