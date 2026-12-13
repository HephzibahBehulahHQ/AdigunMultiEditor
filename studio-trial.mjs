import {accountEnabled, accountRequest, mountOnlineAccount, storedSession} from './online-account.mjs?v=72d4e215c042424a';

const installationKey = 'adigunmultieditor:trial-installation';

function getInstallation() {
  let id = localStorage.getItem(installationKey);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(installationKey, id);
  }
  return id;
}

export function mountStudioTrial(studio, translate) {
  if (!accountEnabled()) return;
  const launcher = studio.querySelector('.account [data-action="Account"]');
  const dot = document.createElement('span');
  dot.className = 'account-status-dot';
  dot.setAttribute('aria-hidden', 'true');
  launcher.append(dot);
  const dialog = document.createElement('dialog');
  dialog.className = 'glass studio-trial';
  dialog.setAttribute('aria-labelledby', 'studio-trial-title');
  const title = document.createElement('h2');
  title.id = 'studio-trial-title';
  const account = document.createElement('section');
  const retry = document.createElement('button');
  retry.textContent = translate('Retry');
  const back = document.createElement('a');
  back.href = '#';
  back.textContent = translate('Back to Overview');
  dialog.append(title, account, retry, back);
  document.body.append(dialog);
  dialog.addEventListener('cancel', event => event.preventDefault());
  for (const type of ['keydown', 'keyup']) {
    dialog.addEventListener(type, event => event.stopPropagation());
  }

  let deadline = 0;
  let revision = 0;
  let timer;
  let session;
  let verified = false;
  const inStudio = () => document.documentElement.dataset.route === 'studio';
  function showStatus(signedIn) {
    verified = signedIn;
    dot.classList.toggle('signed-in', signedIn && navigator.onLine);
    launcher.title = translate(!navigator.onLine ? 'Account · Offline' : signedIn ? 'Account · Signed in' : 'Account · Signed out');
    launcher.setAttribute('aria-label', launcher.title);
  }
  function lock(message, showAccount = false, canRetry = false) {
    showStatus(false);
    title.textContent = translate(message);
    retry.hidden = !canRetry;
    if (!dialog.open) {
      studio.querySelector('#flyout').hidden = true;
      dialog.showModal();
    }
    studio.inert = true;
    if (showAccount && !account.childElementCount) {
      void mountOnlineAccount(account, translate, () => {}, refresh);
    }
  }
  function unlock(duration, signedIn) {
    deadline = performance.now() + duration;
    showStatus(signedIn);
    studio.inert = false;
    dialog.close();
    account.replaceChildren();
    timer = setTimeout(refresh, duration);
  }
  async function refresh() {
    const requestId = ++revision;
    clearTimeout(timer);
    if (!inStudio()) {
      studio.inert = false;
      dialog.close();
      account.replaceChildren();
      return;
    }
    if (!dialog.open) lock('Checking studio access…');
    const started = performance.now();
    try {
      const installationId = navigator.locks
        ? await navigator.locks.request(installationKey, getInstallation)
        : getInstallation();
      session = storedSession();
      const result = await accountRequest({step: 'guest', allowStart: true, installationId}, session ? {session} : {});
      if (requestId !== revision) return;
      const signedIn = result.step === 'signed-in';
      const max = signedIn ? 8 * 60 * 60 * 1000 : 240000;
      if ((!signedIn && result.step !== 'guest') || !Number.isFinite(result.remainingMs) ||
          result.remainingMs < 0 || result.remainingMs > max) throw new Error('Invalid account status');
      const remaining = result.remainingMs - (performance.now() - started);
      if (remaining > 0) unlock(remaining, signedIn);
      else if (result.remainingMs > 0) timer = setTimeout(refresh, result.remainingMs);
      else lock('Your four-minute studio trial has ended.', true);
    } catch {
      if (requestId === revision) lock('Studio access could not be checked.', true, true);
    }
  }
  function resume() {
    if (inStudio() && (session !== storedSession() || (!dialog.open && performance.now() >= deadline))) void refresh();
  }
  retry.onclick = refresh;
  addEventListener('hashchange', refresh);
  addEventListener('focus', resume);
  addEventListener('online', () => { showStatus(verified); resume(); });
  addEventListener('offline', () => showStatus(verified));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) resume(); });
  void refresh();
  return refresh;
}
