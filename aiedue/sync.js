(() => {
  'use strict';

  const PROTOCOL = 'aiedue-presentation-v1';
  const ID = /^[a-f0-9]{32}$/;
  const MAX_STEP = 1000;
  const HEARTBEAT_INTERVAL = 2000;
  const CHANNEL_TIMEOUT = 10000;

  function identifier() {
    const bytes = new Uint8Array(16);
    if (window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = Math.floor(Math.random() * 256);
      }
    }
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  function isOpen(peer) {
    try {
      return Boolean(peer && !peer.closed);
    } catch {
      return false;
    }
  }

  function fromHash(value, max, fallback) {
    const number = Number(value);
    if (!value || !Number.isSafeInteger(number)) return fallback;
    return Math.max(0, Math.min(max, number));
  }

  function statesMatch(a, b) {
    return a.slide === b.slide && a.step === b.step && a.blackout === b.blackout;
  }

  class PresentationSync {
    constructor({slideCount, onState = () => {}, onConnection = () => {}}) {
      if (!Number.isSafeInteger(slideCount) || slideCount < 1) {
        throw new RangeError('slideCount must be a positive integer.');
      }

      const params = new URLSearchParams(window.location.hash.slice(1));
      this.mode = params.get('mode') === 'presenter' ? 'presenter' : 'audience';
      this.connected = false;
      this.slideCount = slideCount;
      this.onState = onState;
      this.onConnection = onConnection;
      this.session = ID.test(params.get('session') || '') ? params.get('session') : identifier();
      this.id = identifier();
      this.origin = window.location.protocol === 'file:' ? 'null' : window.origin;
      this.peer = this.mode === 'presenter' && isOpen(window.opener) ? window.opener : null;
      this.directSeen = false;
      this.lastSeen = 0;
      this.version = 0;
      this.sender = '';
      this.current = {
        slide: fromHash(params.get('slide'), slideCount - 1, 0),
        step: fromHash(params.get('step'), MAX_STEP, 0),
        blackout: params.get('blackout') === '1',
      };

      this.windowHandler = (event) => this.receiveWindow(event);
      window.addEventListener('message', this.windowHandler);
      this.visibilityHandler = () => {
        if (document.visibilityState === 'visible') this.send('hello');
      };
      document.addEventListener('visibilitychange', this.visibilityHandler);

      try {
        this.channel = new BroadcastChannel(PROTOCOL + ':' + this.session);
        this.channel.onmessage = (event) => this.receive(event.data, false);
      } catch {
        this.channel = null;
      }

      this.writeHash();
      this.timer = window.setInterval(() => this.heartbeat(), HEARTBEAT_INTERVAL);
      queueMicrotask(() => {
        this.onState(this.state);
        this.onConnection(this.connected);
        this.send('hello');
      });
    }

    get state() {
      return {...this.current};
    }

    setState(patch) {
      if (!patch || typeof patch !== 'object') return;
      const slide = Number.isSafeInteger(patch.slide)
        ? Math.min(this.slideCount - 1, Math.max(0, patch.slide))
        : this.current.slide;
      const step = Number.isSafeInteger(patch.step)
        ? Math.min(MAX_STEP, Math.max(0, patch.step))
        : slide === this.current.slide ? this.current.step : 0;
      const blackout = typeof patch.blackout === 'boolean' ? patch.blackout : this.current.blackout;
      const next = {slide, step, blackout};
      if (statesMatch(this.current, next)) return;

      this.version = Math.max(Date.now(), this.version + 1);
      this.sender = this.id;
      this.apply(next);
      this.send('state');
    }

    presenterURL() {
      return this.urlFor('presenter');
    }

    audienceURL() {
      return this.urlFor('audience');
    }

    openPresenter() {
      if (this.mode !== 'audience') return false;
      if (isOpen(this.peer)) {
        this.peer.focus();
        this.send('hello');
        this.send('state');
        return true;
      }

      // Keep window.open synchronous so a click's popup permission is still active.
      let presenter;
      try {
        presenter = window.open(
          this.presenterURL(),
          'aiedue-presenter-' + this.session,
          'popup,width=1200,height=820,resizable=yes,scrollbars=yes'
        );
      } catch {
        return false;
      }
      if (!isOpen(presenter)) return false;

      this.peer = presenter;
      this.directSeen = false;
      presenter.focus();
      return true;
    }

    focusAudience() {
      if (this.mode === 'audience') {
        window.focus();
        return true;
      }
      if (!isOpen(this.peer)) return false;
      this.peer.focus();
      return true;
    }

    destroy() {
      window.removeEventListener('message', this.windowHandler);
      document.removeEventListener('visibilitychange', this.visibilityHandler);
      window.clearInterval(this.timer);
      this.channel?.close();
      this.channel = null;
    }

    urlFor(mode) {
      const url = new URL(window.location.href);
      const params = new URLSearchParams();
      if (mode === 'presenter') params.set('mode', mode);
      params.set('session', this.session);
      params.set('slide', String(this.current.slide));
      if (this.current.step) params.set('step', String(this.current.step));
      if (this.current.blackout) params.set('blackout', '1');
      url.hash = params.toString();
      return url.href;
    }

    writeHash() {
      try {
        window.history.replaceState(null, '', this.urlFor(this.mode));
      } catch {
        // Same-document history changes are optional in restricted file viewers.
      }
    }

    apply(state) {
      if (statesMatch(this.current, state)) return;
      this.current = {slide: state.slide, step: state.step, blackout: state.blackout};
      this.writeHash();
      this.onState(this.state);
    }

    changeConnection(connected) {
      if (this.connected === connected) return;
      this.connected = connected;
      this.onConnection(connected);
    }

    heartbeat() {
      if (this.peer && !isOpen(this.peer)) {
        this.peer = null;
        this.directSeen = false;
        this.lastSeen = 0;
        this.changeConnection(false);
      } else if (!this.directSeen && Date.now() - this.lastSeen > CHANNEL_TIMEOUT) {
        this.changeConnection(false);
      }
      this.send(this.connected ? 'pulse' : 'hello');
    }

    send(kind) {
      const message = {
        protocol: PROTOCOL,
        session: this.session,
        mode: this.mode,
        client: this.id,
        kind,
      };
      if (kind === 'state') {
        message.state = this.state;
        message.version = this.version;
        message.sender = this.sender;
      }
      if (isOpen(this.peer)) {
        // file:// message events have the opaque origin 'null'. Verify the
        // sender WindowProxy when receiving because a wildcard is needed here.
        this.peer.postMessage(message, this.origin === 'null' ? '*' : this.origin);
      }
      this.channel?.postMessage(message);
    }

    matches(message) {
      return Boolean(
        message && message.protocol === PROTOCOL && message.session === this.session &&
        message.mode === (this.mode === 'presenter' ? 'audience' : 'presenter') &&
        typeof message.client === 'string' && ID.test(message.client) &&
        ['hello', 'pulse', 'state'].includes(message.kind)
      );
    }

    receiveWindow(event) {
      if (event.origin !== this.origin || !this.matches(event.data) || !event.source) return;
      let reconnected = false;
      if (event.source !== this.peer) {
        if (this.mode !== 'audience' || isOpen(this.peer)) return;
        // A reloaded audience window can recognize its original presenter from
        // the existing opener relationship, without accepting arbitrary tabs.
        try {
          if (event.source.opener !== window) return;
        } catch {
          return;
        }
        this.peer = event.source;
        reconnected = true;
      }
      this.receive(event.data, true);
      if (reconnected && event.data.kind !== 'hello') this.send('hello');
    }

    receive(message, direct) {
      if (!this.matches(message)) return;
      if (direct) this.directSeen = true;
      this.lastSeen = Date.now();
      this.changeConnection(true);

      if (message.kind === 'hello') {
        this.send('state');
        return;
      }
      if (message.kind !== 'state' || !this.validState(message)) return;
      if (message.version < this.version) return;
      if (message.version === this.version && message.sender <= this.sender) return;

      this.version = message.version;
      this.sender = message.sender;
      this.apply(message.state);
    }

    validState(message) {
      const state = message.state;
      return Boolean(state && Number.isSafeInteger(state.slide) &&
        state.slide >= 0 && state.slide < this.slideCount &&
        Number.isSafeInteger(state.step) && state.step >= 0 && state.step <= MAX_STEP &&
        typeof state.blackout === 'boolean' &&
        Number.isSafeInteger(message.version) && message.version >= 0 &&
        typeof message.sender === 'string' && (message.sender === '' || ID.test(message.sender)));
    }
  }

  window.PresentationSync = PresentationSync;
})();
