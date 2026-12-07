const projectsDropdown = document.querySelector('.projects-dropdown');

if (projectsDropdown) {
  document.addEventListener('click', (event) => {
    if (!projectsDropdown.contains(event.target)) {
      projectsDropdown.open = false;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && projectsDropdown.open) {
      const focusWasInside = projectsDropdown.contains(document.activeElement);
      projectsDropdown.open = false;
      if (focusWasInside) projectsDropdown.querySelector('summary').focus();
    }
  });
}
