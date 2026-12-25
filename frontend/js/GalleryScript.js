const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('figcaption');
const endings = document.querySelectorAll('.EndingsContainer button');

let currentIndex = 0;

function showEnding(index) {
    // going past either end wraps around
    currentIndex = (index + endings.length) % endings.length;

    const ending = endings[currentIndex];
    lightboxImg.src = ending.querySelector('img').src;
    lightboxCaption.textContent = ending.textContent.trim();
}

endings.forEach((ending, index) => {
    ending.addEventListener('click', () => {
        showEnding(index);
        lightbox.showModal();
    });
});

document.getElementById('prev').addEventListener('click', () => showEnding(currentIndex - 1));
document.getElementById('next').addEventListener('click', () => showEnding(currentIndex + 1));
document.getElementById('close').addEventListener('click', () => lightbox.close());

// a click on the dark area closes it too (Esc is built in)
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
});

lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showEnding(currentIndex - 1);
    if (e.key === 'ArrowRight') showEnding(currentIndex + 1);
});
