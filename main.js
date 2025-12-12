function render(variables = {}) {
  const cover = `
    <div class="cover">
      <img src="https://i.pinimg.com/736x/62/d5/5f/62d55f786c167fd4450ca440dcb59d39.jpg" />
    </div>
  `;

  document.querySelector("#widget_content").innerHTML = `
    <div class="widget">
      ${cover}
      <img src="https://i.pinimg.com/1200x/9e/1c/c3/9e1cc3131598dfb055c9a587fafea908.jpg" class="photo" />
      <h1>Andie Siervo</h1>
      <h2>Web Developer</h2>
      <h3>Miami, USA</h3>

      <ul class="position-right">
        <li><a href="#" onclick="return false;"><i class="fa fa-twitter"></i></a></li>
        <li><a href="https://github.com/andreasiervo" target="_blank" rel="noopener noreferrer"><i class="fa fa-github"></i></a></li>
        <li><a href="https://www.linkedin.com/in/andreasiervo/" target="_blank" rel="noopener noreferrer"><i class="fa fa-linkedin"></i></a></li>
        <li><a href="#" onclick="return false;"><i class="fa fa-instagram"></i></a></li>
      </ul>
    </div>
  `;
}