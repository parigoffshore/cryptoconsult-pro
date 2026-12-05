'use client';

import Script from 'next/script';
import { useEffect } from 'react';

declare global {
  interface Window {
    google: any;
    googleTranslateElementInit: () => void;
  }
}

export function GoogleTranslateWidget() {
  useEffect(() => {
    const patchTranslateDom = () => {
      const combo = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
      if (combo && !combo.getAttribute('aria-label')) {
        combo.setAttribute('aria-label', 'Choisir la langue du site');
      }
      const frames = document.querySelectorAll<HTMLIFrameElement>(
        'iframe.goog-te-banner-frame, iframe.skiptranslate, iframe[id^=":"]'
      );
      frames.forEach((frame) => {
        if (!frame.getAttribute('title')) {
          frame.setAttribute('title', 'Google Translate');
        }
        frame.tabIndex = -1;
        if (frame.classList.contains('goog-te-banner-frame') || frame.classList.contains('skiptranslate')) {
          frame.style.display = 'none';
        }
      });
    };

    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'fr',
          includedLanguages: 'en,es,fr',
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
        },
        'google_translate_element'
      );
      patchTranslateDom();
    };

    patchTranslateDom();

    const observer = new MutationObserver(() => {
      patchTranslateDom();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div id="google_translate_element" />
      <Script
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="lazyOnload"
      />
    </>
  );
}
