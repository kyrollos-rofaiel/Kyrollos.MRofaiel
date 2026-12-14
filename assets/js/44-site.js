/* Kyrollos Melad — portfolio behaviour */

(function () {
    'use strict';

    function initLightbox() {
        var box = document.getElementById('lightbox');
        if (!box) return;

        var img = document.getElementById('lightbox-img');
        var caption = document.getElementById('lightbox-caption');
        var closeBtn = document.getElementById('lightbox-close');
        var lastFocus = null;

        function open(href, label, alt) {
            lastFocus = document.activeElement;
            img.src = href;
            img.alt = alt || label || 'Document';
            caption.textContent = label || '';
            box.hidden = false;
            document.body.classList.add('is-locked');
            closeBtn.focus();
        }

        function close() {
            box.hidden = true;
            img.removeAttribute('src');
            document.body.classList.remove('is-locked');
            if (lastFocus && lastFocus.focus) lastFocus.focus();
        }

        document.querySelectorAll('[data-doc]').forEach(function (link) {
            link.addEventListener('click', function (event) {
                var thumb = link.querySelector('img');
                event.preventDefault();
                open(link.getAttribute('href'), link.getAttribute('data-doc'), thumb ? thumb.alt : '');
            });
        });

        closeBtn.addEventListener('click', close);

        box.addEventListener('click', function (event) {
            if (event.target === box) close();
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !box.hidden) close();
        });
    }

    function initYear() {
        // keeps the footer honest if the page outlives a year boundary
        document.querySelectorAll('[data-year]').forEach(function (node) {
            node.textContent = String(new Date().getFullYear());
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initLightbox();
        initYear();
    });
})();
