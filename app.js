(() => {
  'use strict';
  const cfg = window.NEXORA_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const menu = $('menuToggle');
  const nav = $('navegacion');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Abrir menú');
    }));
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        menu.focus();
      }
    });
  }
  document.querySelectorAll('.faq-list details').forEach((detail) => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        document.querySelectorAll('.faq-list details').forEach((other) => {
          if (other !== detail) other.open = false;
        });
      }
    });
  });
  const put = (id, txt) => { const el = $(id); if (el && txt) el.textContent = txt; };
  put('versionText', cfg.version ? `Versión ${cfg.version}` : 'Versión en validación');
  put('platformText', cfg.plataforma);
  put('channelText', cfg.canal);

  const button = $('downloadButton');
  const label = $('downloadLabel');
  const helper = $('downloadHelp');
  const checksumArea = $('checksumArea');
  const hashNode = $('hashValue');
  const copy = $('copyHash');
  const info = $('installerInfo');
  const url = String(cfg.downloadUrl || '').trim();
  const sha = String(cfg.sha256 || '').trim().toLowerCase();
  const filename = String(cfg.installerFileName || '').trim();
  const urlValid = /^(https:\/\/[^\s]+|\.\/downloads\/[a-zA-Z0-9._%()\-]+\.exe)$/i.test(url);
  const hashValid = /^[a-f0-9]{64}$/.test(sha);
  const fileValid = /^[^\\/<>:"|?*\x00-\x1f]+\.exe$/i.test(filename);
  // Prohibir accidentalmente un enlace de descarga sin checksum y nombre verificado.
  const canDownload = urlValid && hashValid && fileValid;
  if (button) {
    if (canDownload) {
      button.href = url;
      button.classList.remove('is-disabled');
      button.removeAttribute('aria-disabled');
      if (url.startsWith('./')) button.setAttribute('download', filename);
      else { button.setAttribute('target', '_blank'); button.setAttribute('rel', 'noopener noreferrer'); }
      if (label) label.textContent = 'Descargar para Windows';
      if (helper) helper.textContent = 'Verifica el SHA-256 del instalador antes de ejecutarlo.';
      if (info) info.textContent = `${filename}${cfg.installerSize ? ' · ' + cfg.installerSize : ''}`;
      if (checksumArea) checksumArea.hidden = false;
      if (hashNode) hashNode.textContent = sha;
    } else {
      button.setAttribute('aria-disabled', 'true');
      button.setAttribute('href', '#descargar');
      button.classList.add('is-disabled');
      button.addEventListener('click', (event) => event.preventDefault());
      if (checksumArea) checksumArea.hidden = true;
    }
  }
  if (copy && hashValid) {
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(sha);
        copy.textContent = 'Copiado';
      } catch {
        copy.textContent = 'Selecciona el hash';
        if (hashNode) {
          const selection = window.getSelection();
          const range = document.createRange();
          range.selectNodeContents(hashNode);
          selection.removeAllRanges(); selection.addRange(range);
        }
      }
    });
  }
})();
