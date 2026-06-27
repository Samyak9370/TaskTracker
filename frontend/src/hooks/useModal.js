import { useState, useCallback } from "react";

/**
 * Generic modal state manager.
 *
 * Usage:
 *   const { modal, openModal, closeModal } = useModal();
 *   openModal("form", task);   // opens "form" modal with a task payload
 *   modal.type === "form"      // true
 *   modal.payload              // the task object
 */
export function useModal() {
  const [modal, setModal] = useState({ type: null, payload: null });

  const openModal = useCallback((type, payload = null) => {
    setModal({ type, payload });
  }, []);

  const closeModal = useCallback(() => {
    setModal({ type: null, payload: null });
  }, []);

  const isOpen = (type) => modal.type === type;

  return { modal, openModal, closeModal, isOpen };
}
