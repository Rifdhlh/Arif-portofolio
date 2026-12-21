document.querySelectorAll('.kasivo-diagram').forEach(section => {
  section.addEventListener('toggle', () => {
    const template = section.querySelector('template');
    if (section.open && template) {
      template.replaceWith(template.content.cloneNode(true));
    }
  });
});
