// Confirmation Modal Component for Destructive Actions (PRD Page 19)

export function showConfirmationModal({ title, description, confirmText = 'Confirm', onConfirm, onCancel }) {
  const existing = document.getElementById('global-modal-root');
  if (existing) existing.remove();

  const modalRoot = document.createElement('div');
  modalRoot.id = 'global-modal-root';
  modalRoot.className = 'modal-backdrop';

  modalRoot.innerHTML = `
    <div class="modal-dialog">
      <h2 class="modal-title">${title}</h2>
      <p class="modal-desc">${description}</p>
      <div class="modal-actions">
        <button id="modal-cancel-btn" class="btn btn-secondary">Cancel</button>
        <button id="modal-confirm-btn" class="btn btn-danger">${confirmText}</button>
      </div>
    </div>
  `;

  document.body.appendChild(modalRoot);

  const cancelBtn = modalRoot.querySelector('#modal-cancel-btn');
  const confirmBtn = modalRoot.querySelector('#modal-confirm-btn');

  const cleanup = () => {
    modalRoot.remove();
  };

  cancelBtn.addEventListener('click', () => {
    cleanup();
    if (onCancel) onCancel();
  });

  confirmBtn.addEventListener('click', () => {
    cleanup();
    if (onConfirm) onConfirm();
  });

  modalRoot.addEventListener('click', (e) => {
    if (e.target === modalRoot) {
      cleanup();
      if (onCancel) onCancel();
    }
  });
}
