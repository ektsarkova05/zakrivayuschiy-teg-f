const saveButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('#save-dialog');

saveButton.addEventListener('click', () => saveDialog.showModal());

// При открытии из папки браузер может блокировать внешний SVG в use.
if (location.protocol === 'file:') {
  document.querySelectorAll('use[href="./svg/floppy.svg#floppy"]').forEach((use) => {
    use.parentElement.classList.add('floppy-local');
    use.remove();
  });
}
