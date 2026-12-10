const btn = document.querySelectorAll('.ever-btn');
const modal = document.querySelector('.modal-wrraper');
const close = document.querySelector('.modal-inner__close');

btn.forEach((button) => {
    button.onclick = function () {
        modal.classList.remove('modal-wrraper--close');
    };
});

close.onclick = function () {
    modal.classList.add('modal-wrraper--close');
};
