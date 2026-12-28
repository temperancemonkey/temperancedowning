// GRID ITEM CLICK

// const gridItems = document.querySelectorAll('.grid-item');
// gridItems.forEach(item => {
//     item.addEventListener('click', () => {
//         const targetId = item.dataset.target;
//         const content = document.getElementById(targetId);

//         if (!content) return;
        
//         document.querySelectorAll('.gridContents').forEach(div => {
//             if(div !== content) div.style.display = 'none';
//         });

//         content.style.display = 
//             content.style.display === 'none' ? '' : 'none';
//     });

// });




// WORK SLIDESHOWS

// const imgElements = document.querySelectorAll('.display');

// imgElements.forEach((imgElement) => {

//     const images = imgElement.dataset.images.split(',').map(s => s.trim());

//     let currentIndex = 0;

//     function updateImage() {
//         imgElement.src = images[currentIndex];
//     }

//     imgElement.addEventListener("click", (e) => {
//         const rect = imgElement.getBoundingClientRect();
//         const clickX = e.clientX - rect.left;
    
//         if (clickX < rect.width / 2) {
//             currentIndex = (currentIndex - 1 + images.length) % images.length;
//         } else {
//             currentIndex = (currentIndex + 1) % images.length;
//         }
    
//         updateImage();
//     });
// });

// let stamps = ['/stamps/001.png', '/stamps/002.png', '/stamps/003.png'];

// function addStamp(event) {

//     const mouseX = event.pageX;
//     const mouseY = event.pageY;
//     const randomRotation = Math.random() * 360;
//     const stampIndex = Math.floor(Math.random() * stamps.length);

//     const stamp = document.createElement('img');
//     // stamp.src = stampIndex;

//     stamp.src = stamps[stampIndex];
//     stamp.style.width = 'clamp(150px, 18vw, 250px)';
//     stamp.style.height = 'auto';
//     stamp.style.position = 'absolute';
//     stamp.style.left = `${mouseX}px`; 
//     stamp.style.top = `${mouseY}px`;
//     stamp.style.transform = `translate(-50%, -50%) rotate(${randomRotation}deg)`; 
//     stamp.style.pointerEvents = 'none'; 
//     stamp.style.userSelect = 'none';
//     stamp.style.filter = 'url(#distort)';


//     document.body.append(stamp);

// }

// document.addEventListener('click', addStamp);


// const topics = document.querySelectorAll('.content');
// const pieces = document.querySelector('#pieces');

// topics.forEach(topic => {
//     topic.addEventListener('mouseover', function() {
//         pieces.src = this.dataset.image;
//         pieces.style.display = 'block';
//     });

//     topic.addEventListener('mouseout', function() {
//         pieces.style.display = 'none';
//     });
// });


// function showTime() {

//     const today = new Date();
//     let h = today.getHours();
//     let m = today.getMinutes();
//     let s = today.getSeconds();
//     m = checkTime(m);
//     s = checkTime(s);

//     document.getElementById('time').innerHTML = h + ":" + m + ":" + s;
//     setTimeout(showTime, 1000);

// }

// function checkTime(i) {
//     if (i < 10) {i = "0" + i};
//     return i;
// }

// TICKS



// const clock = document.getElementById('clock');


// function addEl(ourRotation, label) {

//     const ticks = document.createElement('div');

//     ticks.style.position = 'absolute';
//     ticks.style.margin = '0';
//     ticks.style.left = '50%';
//     ticks.style.top = '50%';

//     ticks.style.width = '50px';
//     ticks.style.height = '1px';
//     ticks.style.opacity = '20%';
//     ticks.style.backgroundColor = 'blue';
//     ticks.style.transform = `translate(-50%, -50%) rotate(${ourRotation}deg) translate(400px)`;


//     clock.append(ticks);


// }


// for (let i = 0; i < 24; i = i + 1) {

//     addEl (i * 360/24);

// }



// const topics = document.querySelectorAll('.content');
// const img = document.querySelector('img#pieces');
// const video = document.querySelector('video#pieces');

// topics.forEach(topic => {
//     topic.addEventListener('mouseover', function() {
//         const file = this.dataset.image;
//         if (!file) return; // your first block has no data-image

//         if (file.endsWith('.mp4') || file.endsWith('.mov')) {
//             if (video.getAttribute('src') !== file) video.src = file;
//             video.style.display = 'block';
//             video.play();
//         } else {
//             img.src = file;
//             img.style.display = 'block';
//         }
//     });

//     topic.addEventListener('mouseout', function() {
//         img.style.display = 'none';
//         video.style.display = 'none';
//         video.pause();
//     });
// });

// const galleries = {
//     // makes 1.jpg through 10.jpg
//     gallery: Array.from({ length: 5 }, (_, i) => `assets/gallery/${i + 1}.png`),
//     rtl: ['assets/rtl/1.mov, 2.mov, 3.jpg, 4.gif'],
//     final: Array.from({ length: 8 }, (_, i) => `assets/photos/final/${i + 1}.jpg`)
// };

// const topics = document.querySelectorAll('.item');
// const pieces = document.querySelector('#pieces');
// let current = null;

// topics.forEach(topic => {
//     topic.addEventListener('click', function() {
//         const name = this.dataset.gallery;
//         if (!name) return;

//         pieces.innerHTML = '';

//         // clicking the open title again closes it
//         if (current === name) {
//             current = null;
//             return;
//         }
//         current = name;

//         galleries[name].forEach(path => {
//             const img = document.createElement('img');
//             img.src = path;
//             pieces.appendChild(img);
//         });
//         pieces.scrollTop = 0;
//     });
// });



const titles = document.querySelectorAll('.title');
const media = document.querySelectorAll('[data-project]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    titles.forEach((title) => {
      title.classList.toggle('active', title.id === entry.target.dataset.project);
    });
  });
}, { threshold: 0.6 }); // fires when 60% of an item is visible

media.forEach((item) => observer.observe(item));

titles.forEach((title) => {
  title.addEventListener('click', (event) => {
    const target = document.querySelector(`[data-project="${title.id}"]`);
    if (!target) return;

    event.preventDefault(); // stops the Return to Library link from opening
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});





























