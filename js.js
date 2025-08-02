setTimeout(()=>{
    document.querySelector(".intro").styly.display = "none";
    document.querySelector(".main-content").style.display = "block";
    document.body.style.overflow = "auto";

AOS.init()

}, 4000);

document.addEventListener("DOMContentLoaded", function () {
    AOS.init({
        duration: 1000, // длительность анимации
        once: true      // анимация только при первом появлении
    });
});




document.addEventListener('DOMContentLoaded', () => {
  const accButtons = document.querySelectorAll('.accordion-button');

  accButtons.forEach(button => {
    button.addEventListener('click', () => {
      button.classList.toggle('active');

      const content = button.nextElementSibling;
      if (content.style.maxHeight) {
        content.style.maxHeight = null;
      } else {
        content.style.maxHeight = content.scrollHeight + "px";
      }
    });
  });
});
