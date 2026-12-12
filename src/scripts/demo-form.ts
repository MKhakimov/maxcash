const DEFAULT_MESSAGE = 'Thanks! This is a demo form, so nothing was actually sent.';

document.querySelectorAll<HTMLFormElement>('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const notice = form.querySelector<HTMLElement>('[data-form-notice]');

        form.reset();

        if (!notice) return;

        notice.textContent = form.dataset.demoForm || DEFAULT_MESSAGE;
        notice.hidden = false;
    });
});
