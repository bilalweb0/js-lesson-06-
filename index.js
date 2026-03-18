// Awesome Marvel Site JavaScript

// Get all images
const images = document.querySelectorAll('.hero');

// Hero data with different effects
const heroData = {
    spiderman: { name: 'Spider-Man', effect: 'spin', power: 'Web-slinging!' },
    superman: { name: 'Superman', effect: 'bounce', power: 'Super strength!' },
    batman: { name: 'Batman', effect: 'glow', power: 'Gadgets and strategy!' },
    ironman: { name: 'Iron Man', effect: 'zoom', power: 'High-tech armor!' },
    wonderwoman: { name: 'Wonder Woman', effect: 'shake', power: 'Amazonian strength!' },
    hulk: { name: 'Hulk', effect: 'flip', power: 'SMASH!' }
};

// Add click event to each image
images.forEach((img) => {
    const hero = img.dataset.hero;
    const data = heroData[hero];
    
    img.addEventListener('click', () => {
        // Toggle the specific animation class
        img.classList.add(data.effect);
        
        // Remove the class after animation
        setTimeout(() => {
            img.classList.remove(data.effect);
        }, 1000);
        
        // Show alert with hero name and power
        alert(`${data.name}: ${data.power}`);
        
        // Create power effect
        createPowerEffect(img, data.power);
    });
});

// Function to create power effect
function createPowerEffect(img, power) {
    const effect = document.createElement('div');
    effect.textContent = power;
    effect.classList.add('power-effect');
    effect.style.position = 'absolute';
    effect.style.left = img.offsetLeft + 'px';
    effect.style.top = img.offsetTop + 'px';
    effect.style.color = '#ffeb3b';
    effect.style.fontSize = '1.5rem';
    effect.style.fontWeight = 'bold';
    effect.style.pointerEvents = 'none';
    effect.style.animation = 'powerFade 2s ease-out forwards';
    
    document.body.appendChild(effect);
    
    setTimeout(() => {
        effect.remove();
    }, 2000);
}

// Add CSS for power effect
const style = document.createElement('style');
style.textContent = `
    @keyframes powerFade {
        0% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-50px); }
    }
`;
document.head.appendChild(style);

// Add some dynamic content
const body = document.body;
const button = document.createElement('button');
button.textContent = 'Activate Super Powers!';
button.addEventListener('click', () => {
    // Change background color randomly
    const colors = ['#ffcccc', '#ccffcc', '#ccccff', '#ffffcc'];
    body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    // Add a message
    const message = document.createElement('p');
    message.textContent = 'Super powers activated!';
    message.classList.add('message');
    body.appendChild(message);
    setTimeout(() => message.remove(), 2000);
});
body.appendChild(button);

let arr = ['Spider-Man', 'Superman', 'Another Hero'];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
};

// for (let i = 0; i < 10; i++) {
//   if (i === 5) {
//     continue;
//   }
//   console.log(i);
// }


for (let i = 0; i < 100; i++) {
  if (i % 3 === 0) {
    continue;
    
  }
  console.log(i);
}