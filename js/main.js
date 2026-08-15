/* js/main.js */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', !isExpanded);
            mainNav.classList.toggle('is-open');
        });
    }

    // 2. Menu Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update pressed state
                filterBtns.forEach(b => b.setAttribute('aria-pressed', 'false'));
                btn.setAttribute('aria-pressed', 'true');

                const filter = btn.getAttribute('data-filter');

                menuItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // 3. Lightbox
    const galleryThumbs = Array.from(document.querySelectorAll('.gallery-thumb'));
    const lightbox = document.getElementById('lightbox');
    
    if (lightbox && galleryThumbs.length > 0) {
        const lightboxImg = lightbox.querySelector('[data-lightbox-image]') || lightbox.querySelector('img');
        const lightboxCaption = lightbox.querySelector('[data-lightbox-caption]');
        const lightboxCount = lightbox.querySelector('[data-lightbox-count]');
        const btnClose = lightbox.querySelector('[data-lightbox-close]') || lightbox.querySelector('.lightbox-close');
        const btnPrev = lightbox.querySelector('[data-lightbox-prev]');
        const btnNext = lightbox.querySelector('[data-lightbox-next]');
        let currentIndex = 0;
        let currentFocus = null;

        const updateLightbox = () => {
            const thumb = galleryThumbs[currentIndex];
            const imgUrl = thumb.getAttribute('data-full') || thumb.querySelector('img').src;
            const caption = thumb.getAttribute('data-caption') || thumb.querySelector('img').alt;

            lightboxImg.src = imgUrl;
            lightboxImg.alt = caption;
            
            if (lightboxCaption) {
                lightboxCaption.textContent = caption;
            }
            if (lightboxCount) {
                lightboxCount.textContent = `${currentIndex + 1} of ${galleryThumbs.length}`;
            }
        };

        const openLightbox = (index) => {
            currentIndex = index;
            currentFocus = document.activeElement;
            updateLightbox();
            lightbox.removeAttribute('hidden');
            lightbox.setAttribute('aria-hidden', 'false');
            if (btnClose) btnClose.focus();
            document.addEventListener('keydown', handleKeys);
            document.body.style.overflow = 'hidden';
        };

        const closeLightbox = () => {
            lightbox.setAttribute('hidden', '');
            lightbox.setAttribute('aria-hidden', 'true');
            if (currentFocus) {
                currentFocus.focus();
            }
            document.removeEventListener('keydown', handleKeys);
            document.body.style.overflow = '';
        };

        const nextImage = () => {
            currentIndex = (currentIndex + 1) % galleryThumbs.length;
            updateLightbox();
        };

        const prevImage = () => {
            currentIndex = (currentIndex - 1 + galleryThumbs.length) % galleryThumbs.length;
            updateLightbox();
        };

        const handleKeys = (e) => {
            if (e.key === 'ArrowRight') nextImage();
            if (e.key === 'ArrowLeft') prevImage();
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'Tab') {
                e.preventDefault();
                if (btnClose) btnClose.focus();
            }
        };

        galleryThumbs.forEach((thumb, index) => {
            thumb.addEventListener('click', () => openLightbox(index));
        });

        if (btnClose) btnClose.addEventListener('click', closeLightbox);
        if (btnNext) btnNext.addEventListener('click', nextImage);
        if (btnPrev) btnPrev.addEventListener('click', prevImage);
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // 4. Form Validation
    const contactForm = document.getElementById('contact-form');
    const errorSummary = document.getElementById('error-summary');
    const errorList = document.getElementById('error-list');
    const formSuccess = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Reset errors
            errorSummary.classList.remove('is-visible');
            errorList.innerHTML = '';
            const fields = contactForm.querySelectorAll('input, select, textarea');
            fields.forEach(field => {
                field.setAttribute('aria-invalid', 'false');
                const errorMsg = document.getElementById(`${field.id}-error`);
                if (errorMsg) errorMsg.classList.remove('is-visible');
            });

            let hasErrors = false;
            
            // Validate Required Fields
            const requiredFields = contactForm.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
                    hasErrors = true;
                    field.setAttribute('aria-invalid', 'true');
                    
                    const errorMsg = document.getElementById(`${field.id}-error`);
                    if (errorMsg) errorMsg.classList.add('is-visible');

                    // Add to summary
                    const li = document.createElement('li');
                    const a = document.createElement('a');
                    a.href = `#${field.id}`;
                    
                    let fieldName = 'Field';
                    if (field.labels && field.labels.length > 0) {
                        fieldName = field.labels[0].textContent.replace('*', '').trim();
                    } else if (field.previousElementSibling) {
                        fieldName = field.previousElementSibling.textContent.trim();
                    }
                    
                    a.textContent = `${fieldName} is required.`;
                    li.appendChild(a);
                    errorList.appendChild(li);
                }
            });

            // Validate Email format
            const emailField = document.getElementById('email');
            if (emailField && emailField.value.trim() && !emailField.validity.valid) {
                 if(emailField.getAttribute('aria-invalid') !== 'true') {
                    hasErrors = true;
                    emailField.setAttribute('aria-invalid', 'true');
                    const errorMsg = document.getElementById(`email-error`);
                    if (errorMsg) errorMsg.classList.add('is-visible');
                    
                    const li = document.createElement('li');
                    const a = document.createElement('a');
                    a.href = `#email`;
                    a.textContent = `Please enter a valid email address.`;
                    li.appendChild(a);
                    errorList.appendChild(li);
                 }
            }

            if (hasErrors) {
                errorSummary.classList.add('is-visible');
                errorSummary.focus();
            } else {
                // Success
                contactForm.style.display = 'none';
                formSuccess.classList.add('is-visible');
            }
        });
    }

    // 5. Interaction: Roast Curve Draw-in Observer
    const roastCurves = document.querySelectorAll('.roast-curve-path');
    
    if (roastCurves.length > 0 && window.IntersectionObserver) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    observer.unobserve(entry.target);
                } else {
                    entry.target.style.animationPlayState = 'paused';
                }
            });
        }, { threshold: 0.1 });

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        roastCurves.forEach(curve => {
            if (!prefersReducedMotion) {
                curve.style.animationPlayState = 'paused';
                observer.observe(curve);
            } else {
                 curve.style.strokeDashoffset = '0';
                 curve.style.animation = 'none';
            }
        });
    }
});