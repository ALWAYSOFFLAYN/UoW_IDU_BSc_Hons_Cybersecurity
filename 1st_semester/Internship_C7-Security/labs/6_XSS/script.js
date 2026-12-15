// script.js
window.onload = () => {
    const flagElement = document.querySelector('.final-flag');

    const img = document.createElement('img');
    img.src = './misc/image.jpeg';
    img.alt = 'Overlay Image';
    img.style.position = 'absolute';
    img.style.top = '0';
    img.style.left = '0';
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.zIndex = '1';

    flagElement.parentNode.insertBefore(img, flagElement);

    // im inserting the flag text dynamically; in previous version user could simply copy the flag from raw html. Now he can not!
    flagElement.textContent = 'ctf{xss_th4t_1m4g3}';
};