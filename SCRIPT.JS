let minutes = 0;
    let seconds = 0;
    let miliseconds = 0;

    let min = document.getElementById("min");
    let sec = document.getElementById("sec");
    let mili = document.getElementById("mili");

    let renderTimer = () => {
      min.innerHTML = String(minutes).padStart(2, "0");
      sec.innerHTML = String(seconds).padStart(2, "0");
      mili.innerHTML = String(miliseconds).padStart(2, "0");
    };

    renderTimer();

    let timer = () => {
      miliseconds++;
      if (miliseconds === 100) {
        miliseconds = 0;
        seconds++;
        if (seconds === 60) {
          seconds = 0;
          minutes++;
        }
      }
      renderTimer();
    };

    let interval;

    let start = () => {
      if (!interval) {
        interval = setInterval(timer, 10);
      }
    };

    let pause = () => {
      clearInterval(interval);
      interval = null;
    };

    let reset = () => {
      minutes = 0;
      seconds = 0;
      miliseconds = 0;
      pause();
      renderTimer();
    };