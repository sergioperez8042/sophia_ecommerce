"use client";

import { useEffect, useRef } from 'react';
import Image from 'next/image';

const NOTICE_TEXT = {
  title: 'Pausa temporal de pedidos',
  firstParagraph: 'Estamos preparando nuestra próxima entrega para atenderte cada día mejor.',
  secondParagraph: 'Por eso, durante unos días no estamos recibiendo pedidos. Muy pronto volveremos a estar disponibles.',
  closing: 'Gracias por tu paciencia y por confiar en Sophia.',
};

export default function OrdersPausedNotice() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    // The modal top layer makes the rest of the document inert, including portals.
    const open = () => {
      dialog.showModal();
      cardRef.current?.focus();
    };
    // Browsers may still close a modal dialog (double Escape, Android back
    // gesture) even when `cancel` is prevented. Reopen it so it can't be dismissed.
    dialog.addEventListener('close', open);
    open();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.removeEventListener('close', open);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="orders-paused-title"
      aria-describedby="orders-paused-description"
      onCancel={event => event.preventDefault()}
      onKeyDown={event => {
        if (event.key === 'Tab') {
          event.preventDefault();
          cardRef.current?.focus();
        }
      }}
      className="fixed inset-0 z-[2147483647] m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto border-0 bg-black/50 p-4 text-gray-900 backdrop:bg-transparent backdrop:backdrop-blur-sm dark:text-gray-100 sm:p-6"
    >
      <div className="flex min-h-full items-center justify-center">
        <div
          ref={cardRef}
          tabIndex={-1}
          className="w-full max-w-lg rounded-3xl bg-white p-6 text-center shadow-2xl outline-none dark:bg-[#15241B] sm:p-10"
        >
          <Image src="/images/logo-sophia.png" alt="Sophia" width={160} height={160} className="mx-auto mb-6 rounded-xl bg-white object-contain" priority />
          <h1 id="orders-paused-title" className="text-2xl font-semibold sm:text-3xl">{NOTICE_TEXT.title}</h1>
          <div id="orders-paused-description" className="mt-5 space-y-4 text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:text-base">
            <p>{NOTICE_TEXT.firstParagraph}</p>
            <p>{NOTICE_TEXT.secondParagraph}</p>
            <p className="text-sm font-medium text-[#2E4A3A] dark:text-[#A9C6B4]">{NOTICE_TEXT.closing}</p>
          </div>
        </div>
      </div>
    </dialog>
  );
}
