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




// 32-masala: 
let sum32 = 0;
let i32 = 1;
while (i32 <= 100) {
    if (i32 % 2 !== 0) {
        sum32 += i32;
    }
    i32++;
}
console.log("32-masala (Toq sonlar yig'indisi):", sum32);


// 33-masala: 
let word33 = "Marvel";
let reversed33 = "";
let i33 = word33.length - 1;
while (i33 >= 0) {
    reversed33 += word33[i33];
    i33--;
}
console.log("33-masala (Teskari so'z):", reversed33);


// 34-masala: 
console.log("34-masala (5 ga bo'linadiganlar):");
let i34 = 1;
do {
    if (i34 % 5 === 0) {
        console.log(i34);
    }
    i34++;
} while (i34 <= 50);


// 35-masala: 
let i35 = 1;
while (i35 <= 10) {
    console.log(i35 + ". Salom, dunyo!");
    i35++;
}


// 36-masala: 
let sum36 = 0;
let i36 = 1;
while (i36 <= 10) {
    sum36 += i36;
    i36++;
}
console.log("36-masala (1-10 yig'indisi):", sum36);


// 37-masala: 
let str37 = "abba";
let back37 = "";
let i37 = str37.length - 1;
while (i37 >= 0) {
    back37 += str37[i37];
    i37--;
}
console.log("37-masala (Palindrom):", str37 === back37 ? "Palindrom" : "Palindrom emas");


// 38-masala: 
let A = 1, B = 20;
let count38 = 0, totalSum38 = 0;
let n38 = A;
while (n38 <= B) {
    let isPrime = true;
    if (n38 < 2) isPrime = false;
    let j = 2;
    while (j * j <= n38) {
        if (n38 % j === 0) {
            isPrime = false;
            break;
        }
        j++;
    }
    if (isPrime) {
        count38++;
        totalSum38 += n38;
    }
    n38++;
}
console.log(`38-masala (Tub sonlar): Soni: ${count38}, Yig'indisi: ${totalSum38}`);


// 39-masala: 
let i39 = 1;
while (i39 <= 10) {
    if (i39 % 5 === 0) {
        console.log("39-masala (5 ga bo'linuvchi):", i39);
    }
    i39++;
}


// 40-masala: 
let i40 = 1;
console.log("40-masala (Kvadratlar):");
do {
    console.log(`${i40} ning kvadrati: ${i40 * i40}`);
    i40++;
} while (i40 <= 5);