 let colors = ["red", "green", "blue", "yellow", "pink"];
  let i = 0;

  document.getElementById("box").onclick = function () {
    this.style.backgroundColor = colors[i];
    i++;
    if (i >= colors.length) i = 0;
  };
  let colors1 = ["red", "green", "blue", "yellow", "pink"];
  let i1 = 0;

  document.getElementById("box1").onclick = function () {
    this.style.backgroundColor = colors[i];
    i++;
    if (i >= colors.length) i = 0;
  };
  let colors2 = ["red", "green", "blue", "yellow", "pink"];
  let i2 = 0;

  document.getElementById("box2").onclick = function () {
    this.style.backgroundColor = colors[i];
    i++;
    if (i >= colors.length) i = 0;
  }; 
   let changed = false;

    document.getElementById("box3").onclick = function () {
      if (changed === false) {
        this.style.backgroundImage =
          'url("https://picsum.photos/300/300?2")';
        changed = true;
      } else {
        this.style.backgroundImage =
          'url("https://picsum.photos/300/300?1")';
        changed = false;
      }
    };