const origin = 'https://adigunmultieditor.hephzibahbehulah.com';
const endpoint = 'https://fqcbfnktdvqojyezxeis.supabase.co/functions/v1/adigunmultieditor-accounts';
const sessionKey = 'adigunmultieditor:account-session';
const sealed = /^[0-9a-f]{24}\.(?:[0-9a-f]{2}){17,8192}$/;

const messages = {
  'invalid-product-credentials': 'Email or password is incorrect.',
  'invalid-or-expired-email-code': 'The code is incorrect or expired.',
  'email-code-request-required': 'Request a new email code.',
  'invalid-email-or-password': 'Check your email and password.',
  'invalid-email-code': 'Enter the numeric email code.',
  'email-code-unavailable': 'The email code could not be sent. Try again later.',
  'wait-and-retry': 'Too many requests. Wait and try again.',
  'product-account-not-authorized': 'This account could not be verified.',
};

export const accountEnabled = () => location.origin === origin &&
  Boolean(document.querySelector('meta[name="multieditor-online-accounts"][content="enabled"]'));

export function storedSession() {
  try { return sessionStorage.getItem(sessionKey); } catch { return null; }
}

export async function accountRequest(body, tickets = {}) {
  const response = await fetch(endpoint, {
    method: 'POST', credentials: 'omit', redirect: 'error', cache: 'no-store',
    signal: AbortSignal.timeout(12000),
    headers: {'Content-Type': 'application/json',Accept:'application/json;hb-account-identity=1, application/json;q=0.9'},
    body: JSON.stringify({...body, tickets}),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(messages[result.error] ?? 'Online sign-in is currently unavailable.');
  return result;
}

export async function mountOnlineAccount(container, translate, reposition, onSessionChange = () => {}) {
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  const controls = document.createElement('div');
  container.append(status, controls);
  const announce = text => { status.textContent = translate(text); reposition(); };
  if (!accountEnabled()) {
    announce('Online sign-in is currently unavailable.');
    return;
  }

  let challenge;
  let session = storedSession();
  function updateSession(value) {
    session = value;
    try {
      if (value) sessionStorage.setItem(sessionKey, value);
      else sessionStorage.removeItem(sessionKey);
    } catch { /* Keep the current panel usable without storage. */ }
  }
  async function request(body, expected) {
    const tickets = {};
    if (sealed.test(session ?? '')) tickets.session = session;
    if (sealed.test(challenge ?? '')) tickets.challenge = challenge;
    const result = await accountRequest(body, tickets);
    if (!container.isConnected) throw new Error('Online sign-in is currently unavailable.');
    if (!expected.includes(result.step)) {
      throw new Error(messages[result.error] ?? 'Online sign-in is currently unavailable.');
    }
    const updates = result.ticketUpdates ?? {};
    if (Object.hasOwn(updates, 'challenge')) challenge = sealed.test(updates.challenge ?? '') ? updates.challenge : undefined;
    if (body.step !== 'sign-out' && Object.hasOwn(updates, 'session')) {
      updateSession(sealed.test(updates.session ?? '') ? updates.session : undefined);
    }
    return result.step;
  }

  function button(label, click) {
    const control = document.createElement('button');
    control.type = 'button';
    control.textContent = translate(label);
    control.onclick = click;
    controls.append(control);
  }
  function form(fields, label, submit) {
    const node = document.createElement('form');
    node.style.display = 'grid';
    node.style.gap = '6px';
    const inputs = fields.map(([name, attributes]) => {
      const wrapper = document.createElement('label');
      const input = document.createElement('input');
      input.style.width = '100%';
      Object.assign(input, {required: true}, attributes);
      wrapper.append(translate(name), input);
      node.append(wrapper);
      return input;
    });
    const apply = document.createElement('button');
    apply.type = 'submit';
    apply.textContent = translate(label);
    node.append(apply);
    node.onsubmit = async event => {
      event.preventDefault();
      if (apply.disabled) return;
      const buttons = [...controls.querySelectorAll('button')];
      for (const control of buttons) control.disabled = true;
      try { await submit(...inputs.map(input => input.value)); }
      catch (error) { announce(error instanceof TypeError || error.name === 'TimeoutError' ? 'Online sign-in is currently unavailable.' : error.message); }
      finally {
        for (const input of inputs) if (input.type === 'password') input.value = '';
        for (const control of buttons) control.disabled = false;
      }
    };
    controls.append(node);
  }
  function signedOut(message = 'Signed out.') {
    controls.replaceChildren();
    challenge = undefined;
    button('Sign in', () => credentials('sign-in'));
    button('Create account', () => credentials('register'));
    button('Reset password', () => credentials('reset-password'));
    announce(message);
  }
  function credentials(mode) {
    controls.replaceChildren();
    form([
      ['Email', {type: 'email', autocomplete: 'email', maxLength: 254}],
      ['Password', {type: 'password', autocomplete: mode === 'sign-in' ? 'current-password' : 'new-password', minLength: 12, maxLength: 256}],
    ], 'Send verification code', async (email, password) => {
      await request({step: 'begin', mode, email, password}, ['verify']);
      controls.replaceChildren();
      form([['Email code', {autocomplete: 'one-time-code', inputMode: 'numeric', pattern: '[0-9]{6,10}'}]], 'Verify email code', async code => {
        const step = await request({step: 'verify', code}, ['signed-in', 'registered', 'password-reset']);
        if (['signed-in', 'registered'].includes(step) && session) {
          signedIn();
          onSessionChange();
        }
        else if (step === 'registered') signedOut('Account verified. Sign in to continue.');
        else if (step === 'password-reset') signedOut('Password reset. Sign in to continue.');
        else announce('Online sign-in is currently unavailable.');
      });
      button('Cancel', () => signedOut());
      announce('Enter the verification code sent to your email.');
    });
    button('Cancel', () => signedOut());
    announce(mode === 'sign-in' ? 'Sign in' : mode === 'register' ? 'Create account' : 'Reset password');
  }
  function signedIn() {
    controls.replaceChildren();
    button('Sign out', () => {
      const signOut = request({step: 'sign-out'}, ['signed-out']);
      updateSession(undefined);
      signedOut();
      onSessionChange();
      void signOut.catch(() => { /* The browser session has already been removed. */ });
    });
    announce('Signed in.');
  }
  announce('Checking account availability…');
  try {
    const step = await request({step: 'guest', allowStart: false}, ['signed-in', 'guest']);
    if (step === 'signed-in') signedIn();
    else {
      updateSession(undefined);
      signedOut();
    }
  } catch {
    announce('Online sign-in is currently unavailable.');
  }
}
