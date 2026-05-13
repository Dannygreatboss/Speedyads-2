<script>
  const scenes = ['s1','s2','s3','s4','s5','s6'];
  const labels = ['City Life','Booking','Drivers','Safe Rides','Partners','Download'];
  let cur = 0;
  let timer;
  const DURATION = 5000;
  let progStart;

  function buildDots() {
    scenes.forEach((sid, i) => {
      const container = document.getElementById('dots' + (i+1));
      if (!container) return;
      container.innerHTML = '';
      scenes.forEach((_, j) => {
        const d = document.createElement('div');
        d.className = 'dot' + (j === i ? ' active' : '');
        d.onclick = () => goTo(j);
        container.appendChild(d);
      });
    });
  }

  function goTo(idx) {
    clearInterval(timer);
    document.getElementById(scenes[cur]).classList.remove('active');
    cur = idx;
    document.getElementById(scenes[cur]).classList.add('active');
    buildDots();
    startProgress();
  }

  function startProgress() {
    const prog = document.getElementById('prog');
    progStart = Date.now();
    prog.style.width = '0%';
    clearInterval(timer);
    timer = setInterval(() => {
      const elapsed = Date.now() - progStart;
      const pct = Math.min((elapsed / DURATION) * 100, 100);
      prog.style.width = pct + '%';
      if (elapsed >= DURATION) {
        clearInterval(timer);
        goTo((cur + 1) % scenes.length);
      }
    }, 50);
  }

  buildDots();
  startProgress();
</script>
