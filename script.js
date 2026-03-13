const shoes = [{
  id: '3',
  image: 'images/shoes/green-shoe.jpg',
  name: 'Green Running Shoes',
  color1: '#96d66b',
  color2: '#429321'
}, {
  id: '2',
  image: 'images/shoes/purple-shoe.jpg',
  name: 'Purple Running Shoes',
  color1: '#a258ff',
  color2: '#6a1b9a'
}, {
  id: '8',
  image: 'images/shoes/orange-shoe.jpg',
  name: 'Orange Running Shoes',
  color1: '#fbb175',
  color2: '#e65100'
}, {
  id: '4',
  image: 'images/shoes/yellow-shoe.jpg',
  name: 'Yellow Running Shoes',
  color1: '#ffe600',
  color2: '#dea61a'
}, {
  id: '5',
  image: 'images/shoes/orange-shoe.jpg',
  name: 'Orange Running Shoes',
  color1: '#fbb175',
  color2: '#e65100'
}, {
  id: '10',
  image: 'images/shoes/green-shoe.jpg',
  name: 'Green Running Shoes',
  color1: '#96d66b',
  color2: '#429321'
}, {
  id: '7',
  image: 'images/shoes/blue-shoe.jpg',
  name: 'Blue Running Shoes',
  color1: '#75a8e1',
  color2: '#1a5ab0'
}, {
  id: '6',
  image: 'images/shoes/purple-shoe.jpg',
  name: 'Purple Running Shoes',
  color1: '#a258ff',
  color2: '#6a1b9a'
}, {
  id: '9',
  image: 'images/shoes/blue-shoe.jpg',
  name: 'Blue Running Shoes',
  color1: '#75a8e1',
  color2: '#1a5ab0'
}, {
  id: '1',
  image: 'images/shoes/yellow-shoe.jpg',
  name: 'Yellow Running Shoes',
  color1: '#ffe600',
  color2: '#dea61a'
}, {
  id: '11',
  image: 'images/shoes/orange-shoe.jpg',
  name: 'Orange Running Shoes',
  color1: '#fbb175',
  color2: '#e65100'
}];

const cardsSection = document.querySelector('.js-cards-section');

generateCards();

function generateCards() {
  let shoesHtml = '';
  shoes.forEach((shoe, index) => {
    shoesHtml += `
    <div class="shoe-card js-shoe-card-${shoe.id} ${index === 5 ? '' : 'back-card'}">
      <div class="card-top-section">
        <img class="shoe-image" src="${shoe.image}">
      </div>
      <div class="card-bottom-section">
        <div class="name">${shoe.name}</div>
        <div class="rating">
          <img class="stars" src="images/icons/rating-50.png">
        </div>
        <button class="add-to-cart-button">Add to Cart</button>
      </div>
    </div>
    `;
  });

  cardsSection.innerHTML = shoesHtml;
  changeGradient(shoes[5].color1, shoes[5].color2, document.body);
};

function nextRightCard() {
  const swapCard = shoes[0];
  document.querySelector(`.js-shoe-card-${swapCard.id}`).style.display = 'none';
  document.querySelector(`.js-shoe-card-${shoes[5].id}`).classList.add('back-card');
  document.querySelector(`.js-shoe-card-${shoes[6].id}`).classList.remove('back-card');
  
  shoes.splice(shoes[0], 1);
  shoes.push(swapCard);

  let leftPadding = 370;
  let rightPadding = 0;
  cardsSection.style['padding-left'] = `${leftPadding}px`;

  const target = 370;
  const duration = 600;

  const start = performance.now();

  function update() {
    const elapsed = performance.now() - start;
    const progress = Math.min(elapsed / duration, 1);

    rightPadding = Math.floor(progress * target); // increases from 0 to 370 as progress goes 0 to 1
    leftPadding = Math.floor((1 - progress) * target); // decreases from 370 to 0 as progress goes 0 to 1
    cardsSection.style['padding-left'] = `${leftPadding}px`;
    cardsSection.style['padding-right'] = `${rightPadding}px`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      cardsSection.style['padding-right'] = '0';
      generateCards();
    }
  }

  update();
  changeGradient(shoes[5].color1, shoes[5].color2, document.body);
};

function nextLeftCard() {
  const swapCard = shoes[shoes.length - 1];
  document.querySelector(`.js-shoe-card-${swapCard.id}`).style.display = 'none';
  document.querySelector(`.js-shoe-card-${shoes[5].id}`).classList.add('back-card');
  document.querySelector(`.js-shoe-card-${shoes[4].id}`).classList.remove('back-card');
  
  shoes.splice(shoes.length - 1, 1);
  shoes.unshift(swapCard);

  let leftPadding = 0;
  let rightPadding = 370;
  cardsSection.style['padding-right'] = `${rightPadding}px`;

  const target = 370;
  const duration = 600;

  const start = performance.now();

  function update() {
    const elapsed = performance.now() - start;
    const progress = Math.min(elapsed / duration, 1);

    leftPadding = Math.floor(progress * target); // increases from 0 to 370 as progress goes 0 to 1
    rightPadding = Math.floor((1 - progress) * target); // decreases from 370 to 0 as progress goes 0 to 1
    cardsSection.style['padding-left'] = `${leftPadding}px`;
    cardsSection.style['padding-right'] = `${rightPadding}px`;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      cardsSection.style['padding-left'] = '0';
      generateCards();
    }
  }

  update();
  changeGradient(shoes[5].color1, shoes[5].color2, document.body);
};

const leftCardButton = document.querySelector('.js-left-card-button');
const rightCardButton = document.querySelector('.js-right-card-button');

rightCardButton.addEventListener('click', () => {
  nextRightCard();
  rightCardButton.classList.add('no-click');
  rightCardButton.disabled = true;

  setTimeout(() => {
    rightCardButton.classList.remove('no-click');
    rightCardButton.disabled = false;
  }, 620);
});

leftCardButton.addEventListener('click', () => {
  nextLeftCard();
  leftCardButton.classList.add('no-click');
  leftCardButton.disabled = true;

  setTimeout(() => {
    leftCardButton.classList.remove('no-click');
    leftCardButton.disabled = false;
  }, 620);
});

function changeGradient(color1, color2, element) {
  const overlay = document.createElement("div");
  overlay.className = "gradientOverlay";
  overlay.style.background = `linear-gradient(to right, ${color1}, ${color2})`;

  element.appendChild(overlay);

  requestAnimationFrame(()=>{
    overlay.style.opacity = "1";
  });

  setTimeout(()=>{
    element.style.background = overlay.style.background;
    overlay.remove();
  },600);
}

let mobileHeaderIsShowing = false;
const mobileHeader = document.querySelector('.js-mobile-header');
document.querySelector('.js-hamburger-menu-button').addEventListener('click', () => {
  if (mobileHeaderIsShowing) {
    mobileHeader.classList.remove('show-mobile-header');
    mobileHeaderIsShowing = false;
  } else {
    mobileHeader.classList.add('show-mobile-header');
    mobileHeaderIsShowing = true;
  }
});