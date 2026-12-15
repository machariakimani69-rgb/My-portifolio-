(function () {
  const pages = [
    { file: 'index.html', label: 'Home' },
    { file: 'about.html', label: 'About' },
    { file: 'skills.html', label: 'Skills' },
    { file: 'education.html', label: 'Education' },
    { file: 'projects.html', label: 'Projects' },
    { file: 'athletics.html', label: 'Athletics' },
    { file: 'coding.html', label: 'Coding' },
    { file: 'academic-record.html', label: 'Academic Record' },
    { file: 'professional-focus.html', label: 'Professional Focus' },
    { file: 'contact.html', label: 'Contact' },
  ];

  function currentFile() {
    const path = location.pathname.replace(/\/+$/, '');
    const segments = path.split('/');
    return segments[segments.length - 1] || 'index.html';
  }

  function currentIndex() {
    return pages.findIndex((page) => page.file === currentFile());
  }

  function goTo(file) {
    location.href = file;
  }

  function build() {
    const container = document.getElementById('section-nav-container');
    if (!container) {
      return;
    }
    container.innerHTML = '';

    const idx = currentIndex();
    const isFirst = idx <= 0;
    const isLast = idx >= pages.length - 1;
    const prevPage = pages[Math.max(0, idx - 1)];
    const nextPage = pages[Math.min(pages.length - 1, idx + 1)];

    const nav = document.createElement('nav');
    nav.className = 'section-nav';
    nav.setAttribute('aria-label', 'Section navigation');

    const inner = document.createElement('div');
    inner.className = 'section-nav-inner';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'section-nav-btn section-nav-prev';
    prevBtn.textContent = 'Prev';
    prevBtn.disabled = isFirst;
    prevBtn.setAttribute(
      'aria-label',
      isFirst ? 'This is the first section' : 'Previous section: ' + prevPage.label,
    );
    prevBtn.title = isFirst ? '' : 'Previous: ' + prevPage.label;
    if (!isFirst) {
      prevBtn.addEventListener('click', () => goTo(prevPage.file));
    }

    const select = document.createElement('select');
    select.className = 'section-nav-select';
    select.setAttribute('aria-label', 'Explore sections');
    pages.forEach((page, index) => {
      const option = document.createElement('option');
      option.value = page.file;
      option.textContent = page.label;
      if (index === idx) {
        option.selected = true;
      }
      select.append(option);
    });
    select.addEventListener('change', () => {
      goTo(select.value);
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'section-nav-btn section-nav-next';
    nextBtn.textContent = 'Next';
    nextBtn.disabled = isLast;
    nextBtn.setAttribute(
      'aria-label',
      isLast ? 'This is the last section' : 'Next section: ' + nextPage.label,
    );
    nextBtn.title = isLast ? '' : 'Next: ' + nextPage.label;
    if (!isLast) {
      nextBtn.addEventListener('click', () => goTo(nextPage.file));
    }

    inner.append(prevBtn, select, nextBtn);
    nav.append(inner);
    container.append(nav);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
