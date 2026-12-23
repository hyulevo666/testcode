/* ==========================================================================
   CẤN HỒNG NHUNG — PERSONAL PROFILE INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const OFFICIAL_PROFILE_URL = 'https://nhunnhunprofile.vercel.app/';

    const toast = document.getElementById('toastNotification');
    const toastMsg = document.getElementById('toastMsg');
    let toastTimeout = null;

    function showToast(message, isSuccess = true) {
        if (!toast || !toastMsg) return;
        if (toastTimeout) clearTimeout(toastTimeout);
        toastMsg.textContent = message;
        toast.classList.toggle('is-error', !isSuccess);
        toast.classList.add('show');

        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 2800);
    }

    // --- Modal helpers ---
    let lastFocusedElement = null;

    function openModal(modal) {
        if (!modal) return;
        lastFocusedElement = document.activeElement;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        const closeBtn = modal.querySelector('.modal-close-btn, .lightbox-close');
        if (closeBtn) closeBtn.focus();
    }

    function closeModal(modal) {
        if (!modal || !modal.classList.contains('active')) return;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    }

    // --- Copy helper ---
    function copyToClipboard(url = OFFICIAL_PROFILE_URL, triggerBtn = null) {
        const onSuccess = () => {
            showToast('Đã sao chép liên kết hồ sơ');
            if (triggerBtn) {
                const originalText = triggerBtn.textContent;
                triggerBtn.textContent = 'Đã sao chép';
                setTimeout(() => {
                    triggerBtn.textContent = originalText;
                }, 1800);
            }
        };

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(url).then(onSuccess).catch(() => fallbackCopy(url, onSuccess));
        } else {
            fallbackCopy(url, onSuccess);
        }
    }

    function fallbackCopy(text, onSuccess) {
        const tempInput = document.createElement('input');
        tempInput.value = text;
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
            document.execCommand('copy');
            onSuccess();
        } catch {
            showToast('Không thể tự động sao chép, vui lòng copy thủ công', false);
        }
        document.body.removeChild(tempInput);
    }

    // --- Share Modal & Native Web Share ---
    const shareBtn = document.getElementById('shareBtn');
    const shareModal = document.getElementById('shareModal');
    const closeShareBtn = document.getElementById('closeShareBtn');
    const modalCopyBtn = document.getElementById('modalCopyBtn');
    const copyProfileBtn = document.getElementById('copyProfileBtn');

    const shareFbBtn = document.getElementById('shareFbBtn');
    const shareMessengerBtn = document.getElementById('shareMessengerBtn');
    const shareTelegramBtn = document.getElementById('shareTelegramBtn');
    const shareTwitterBtn = document.getElementById('shareTwitterBtn');

    if (shareFbBtn) {
        shareFbBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(OFFICIAL_PROFILE_URL)}`;
    }
    if (shareMessengerBtn) {
        shareMessengerBtn.href = `fb-messenger://share/?link=${encodeURIComponent(OFFICIAL_PROFILE_URL)}`;
        shareMessengerBtn.addEventListener('click', (e) => {
            if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
                e.preventDefault();
                copyToClipboard(OFFICIAL_PROFILE_URL);
            }
        });
    }
    if (shareTelegramBtn) {
        shareTelegramBtn.href = `https://t.me/share/url?url=${encodeURIComponent(OFFICIAL_PROFILE_URL)}&text=${encodeURIComponent('Trang giới thiệu của Cấn Hồng Nhung (@colacold_)')}`;
    }
    if (shareTwitterBtn) {
        shareTwitterBtn.href = `https://twitter.com/intent/tweet?url=${encodeURIComponent(OFFICIAL_PROFILE_URL)}&text=${encodeURIComponent('Hồ sơ cá nhân của Cấn Hồng Nhung (@colacold_)')}`;
    }

    if (shareBtn) {
        shareBtn.addEventListener('click', async () => {
            if (navigator.share && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
                try {
                    await navigator.share({
                        title: 'Cấn Hồng Nhung (@colacold_)',
                        text: 'Trang giới thiệu cá nhân của Cấn Hồng Nhung',
                        url: OFFICIAL_PROFILE_URL
                    });
                    return;
                } catch (err) {
                    if (err && err.name === 'AbortError') return;
                }
            }
            openModal(shareModal);
        });
    }

    if (closeShareBtn) closeShareBtn.addEventListener('click', () => closeModal(shareModal));
    if (modalCopyBtn) modalCopyBtn.addEventListener('click', () => copyToClipboard(OFFICIAL_PROFILE_URL, modalCopyBtn));
    if (copyProfileBtn) copyProfileBtn.addEventListener('click', () => copyToClipboard(OFFICIAL_PROFILE_URL));

    if (shareModal) {
        shareModal.addEventListener('click', (e) => {
            if (e.target === shareModal) closeModal(shareModal);
        });
    }

    // --- QR Code Modal ---
    const qrBtn = document.getElementById('qrBtn');
    const qrModal = document.getElementById('qrModal');
    const closeQrBtn = document.getElementById('closeQrBtn');
    const qrImage = document.getElementById('qrImage');

    if (qrBtn && qrModal) {
        qrBtn.addEventListener('click', () => {
            if (qrImage) {
                qrImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(OFFICIAL_PROFILE_URL)}`;
            }
            openModal(qrModal);
        });

        if (closeQrBtn) closeQrBtn.addEventListener('click', () => closeModal(qrModal));
        qrModal.addEventListener('click', (e) => {
            if (e.target === qrModal) closeModal(qrModal);
        });
    }

    // --- Avatar Lightbox ---
    const mainAvatar = document.getElementById('mainAvatar');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeLightboxBtn = document.getElementById('closeLightboxBtn');

    if (mainAvatar && lightboxModal && lightboxImg) {
        mainAvatar.addEventListener('click', () => {
            lightboxImg.src = mainAvatar.src;
            openModal(lightboxModal);
        });
    }
    if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', () => closeModal(lightboxModal));
    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) closeModal(lightboxModal);
        });
    }

    // --- Escape key closes active modal ---
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal(shareModal);
            closeModal(qrModal);
            closeModal(lightboxModal);
        }
    });
});
