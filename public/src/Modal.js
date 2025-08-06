function setupReviewModal() {
  const modal = document.getElementById('reviewModal');
  const contentBox = modal.querySelector('.modalReviewBody');
  const closeBtn = modal.querySelector('.modalCloseBtn');
  const overlay = modal.querySelector('.reviewModalOverlay');

  // Abrir modal
  document.addEventListener('click', function (e) {
    const target = e.target.closest('.readMore');
    if (!target) return;

    e.preventDefault();
    const reviewBox = target.closest('.reviewBox');
    const fullReview =
      reviewBox.querySelector('.reviewText')?.textContent ||
      'Texto não encontrado.';
    contentBox.textContent = fullReview;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
  });

  // Fechar modal
  function closeModal() {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    contentBox.textContent = '';
  }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

setupReviewModal();
