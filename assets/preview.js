(() => {
  'use strict';

  document.addEventListener('click', (event) => {
    const messageLink = event.target.closest('[data-preview-message]');
    if (messageLink) {
      event.preventDefault();
      window.alert(messageLink.dataset.previewMessage);
      return;
    }

    const submit = event.target.closest('[data-preview-submit]');
    if (submit) {
      event.preventDefault();
      const form = submit.form;
      if (form?.reportValidity()) {
        window.alert(form.dataset.previewForm);
      }
      return;
    }

    if (event.target.closest('[data-preview-back]')) {
      event.preventDefault();
      if (document.referrer && new URL(document.referrer).origin === location.origin) {
        history.back();
      } else {
        const home = document.querySelector('#logo a');
        if (home) location.assign(home.href);
      }
    }
  });

  document.addEventListener('submit', (event) => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();

    if (form.hasAttribute('data-board-search')) {
      const query = new FormData(form).get('stx')?.trim().toLocaleLowerCase() || '';
      const field = new FormData(form).get('sfl');
      const rows = document.querySelectorAll('#bo_list .tbl_wrap tbody tr, #bo_gall .gall_li');
      rows.forEach((row) => {
        const subject = row.querySelector('.td_subject, .bo_tit');
        if (!subject) return;
        const author = row.querySelector('.td_name, .gall_name');
        const cell = field === 'wr_name' ? author : subject;
        row.hidden = !!query && !(cell?.textContent.toLocaleLowerCase().includes(query));
      });
    }
  }, true);
})();
