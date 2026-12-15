const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Static-hosting-friendly enquiry: opens the visitor's email app. Replace this
// placeholder with the company's real enquiry inbox before publishing.

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formStatus = document.querySelector('.form-status');
    const submitButton = contactForm.querySelector('.form-submit');

    const formData = Object.fromEntries(
        new FormData(contactForm).entries()
    );

    formData._subject = `New Kuvioncorp Website Enquiry - ${formData.service}`;
    formData._template = 'table';

    submitButton.disabled = true;
    formStatus.textContent = 'Sending your enquiry...';

    try {
        const response = await fetch(
            'https://formsubmit.co/ajax/support@kuvioncorp.com',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error('Unable to send enquiry.');
        }

        formStatus.textContent =
            'Thank you! Your enquiry has been sent successfully.';

        contactForm.reset();

    } catch (error) {
        formStatus.textContent =
            'Unable to send your enquiry. Please try again or email support@kuvioncorp.com.';
    } finally {
        submitButton.disabled = false;
    }
});
