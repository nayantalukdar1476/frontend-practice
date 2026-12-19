const main = document.querySelector("main");

const sec1 = document.querySelector(".section1");

const sec2 = document.querySelector(".section2");
const btn = document.querySelectorAll(".btn button");

const sec3 = document.querySelector(".section3");
const pera = document.querySelectorAll(".container .pera");
const btn2 = document.querySelector(".section3 button");

//sec1
setTimeout(() => {
  sec1.style.opacity = "0";
  sec1.style.transform = "translateY(-30px)";
  setTimeout(() => {
    sec1.style.display = "none";

    //sec2 show
    sec2.style.display = "flex";

    setTimeout(() => {
      sec2.style.opacity = "1";
      sec2.style.transform = "translateY(0)";
    }, 100);
  }, 800);
}, 2000);

//sec2
btn.forEach((button) => {
  button.addEventListener("click", () => {
    //sec2 hide
    sec2.style.opacity = "0";
    sec2.style.transform = "translateX(-10px)";

    setTimeout(() => {
      sec2.style.display = "none";

      //sec3 show
      sec3.style.display = "flex";

      setTimeout(() => {
        sec3.style.opacity = "1";
        sec3.style.transform = "translateX(0)";
      }, 100);
    }, 500);

    pera.forEach((pera, index) => {
      setTimeout(
        () => {
          pera.style.opacity = "1";
          pera.style.transform = "translateY(0)";
        },
        (index + 1) * 800,
      );
    });
  });
});

//sec3
btn2.addEventListener("click", () => {
  sec3.style.opacity = "0";
  sec3.style.transform = "translateX(-10px)";

  setTimeout(() => {
    sec3.style.display = "none";
  }, 500);
});
