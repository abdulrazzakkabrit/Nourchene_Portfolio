(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const flights = new WeakMap();
  const tracks = new WeakMap();
  const envelopes = new Map();

  function center(rect) {
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  }

  function bezier(start, first, second, end, steps) {
    return Array.from({ length: steps }, (_, index) => {
      const time = (index + 1) / steps;
      const remaining = 1 - time;
      return {
        x: remaining ** 3 * start.x + 3 * remaining ** 2 * time * first.x + 3 * remaining * time ** 2 * second.x + time ** 3 * end.x,
        y: remaining ** 3 * start.y + 3 * remaining ** 2 * time * first.y + 3 * remaining * time ** 2 * second.y + time ** 3 * end.y,
      };
    });
  }

  function distance(first, second) {
    return Math.hypot(first.x - second.x, first.y - second.y);
  }

  function pathAroundViewport(frame, start, end, clearance) {
    const middle = center(frame);
    const rx = frame.width / 2 - Math.min(frame.width * .23, clearance);
    const ry = frame.height / 2 - Math.min(frame.height * .23, clearance);
    const angle = Math.atan2((start.y - middle.y) / ry, (start.x - middle.x) / rx);
    const pointAt = radians => ({ x: middle.x + rx * Math.cos(radians), y: middle.y + ry * Math.sin(radians) });
    const junction = pointAt(angle);
    const clockwise = { x: -rx * Math.sin(angle), y: ry * Math.cos(angle) };
    const entryLength = distance(start, junction);
    const exitLength = distance(end, junction);
    const entryAlignment = (clockwise.x * (junction.x - start.x) + clockwise.y * (junction.y - start.y)) / Math.max(1, entryLength);
    const exitAlignment = (clockwise.x * (end.x - junction.x) + clockwise.y * (end.y - junction.y)) / Math.max(1, exitLength);
    const direction = entryAlignment + .7 * exitAlignment >= 0 ? 1 : -1;
    const tangent = { x: clockwise.x * direction, y: clockwise.y * direction };
    const tangentLength = Math.hypot(tangent.x, tangent.y);
    const insideFrame = point => ({
      x: Math.max(frame.left, Math.min(frame.left + frame.width, point.x)),
      y: Math.max(frame.top, Math.min(frame.top + frame.height, point.y)),
    });
    const alongTangent = length => insideFrame({
      x: junction.x + tangent.x * length / tangentLength,
      y: junction.y + tangent.y * length / tangentLength,
    });

    const entry = bezier(start, {
      x: .62 * start.x + .38 * junction.x,
      y: .62 * start.y + .38 * junction.y,
    }, alongTangent(-Math.min(entryLength * .55, 96)), junction, 22);
    const lap = Array.from({ length: 120 }, (_, index) => pointAt(angle + direction * 2 * Math.PI * (index + 1) / 120));
    const exit = bezier(junction, alongTangent(Math.min(exitLength * .37, 160)), {
      x: .85 * end.x + .15 * junction.x,
      y: .85 * end.y + .15 * junction.y,
    }, end, 34);
    return [start, ...entry, ...lap, ...exit];
  }

  function distanceProgress(time) {
    const ramp = .18;
    if (time < ramp) return time ** 2 / (2 * ramp * (1 - ramp));
    if (time > 1 - ramp) return 1 - (1 - time) ** 2 / (2 * ramp * (1 - ramp));
    return (time - ramp / 2) / (1 - ramp);
  }

  function keyframesAlong(path, perch, origin, initialScale) {
    const distances = [0];
    for (let index = 1; index < path.length; index += 1) {
      distances.push(distances[index - 1] + distance(path[index - 1], path[index]));
    }
    const length = distances.at(-1);
    let segment = 1;

    return Array.from({ length: 132 }, (_, index) => {
      const offset = index / 131;
      const progress = length * distanceProgress(offset);
      while (segment < distances.length - 1 && distances[segment] < progress) segment += 1;
      const before = path[segment - 1];
      const after = path[segment];
      const step = (progress - distances[segment - 1]) / (distances[segment] - distances[segment - 1] || 1);
      const x = before.x + (after.x - before.x) * step - perch.x;
      const y = before.y + (after.y - before.y) * step - perch.y;
      const scale = initialScale + (1 - initialScale) * offset ** 2 * (3 - 2 * offset);
      return { offset, transformOrigin: origin, transform: `translate3d(${x.toFixed(3)}px, ${y.toFixed(3)}px, 0) scale(${scale.toFixed(4)})` };
    });
  }

  function cancel(root) {
    const flight = flights.get(root);
    if (!flight) return;
    flights.delete(root);
    flight.cleanUp();
    root.removeAttribute('data-flying');
    flight.animation.cancel();
  }

  function fly(root, switchButton, startRect) {
    cancel(root);
    const target = root.querySelector('#guide-fairy') || switchButton;
    const pearl = switchButton.querySelector('.guide-pearl') || switchButton;
    if (reducedMotion.matches || !startRect?.width || !target.animate) return;

    const frame = root.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const perchRect = pearl.getBoundingClientRect();
    if (!perchRect.width || frame.width < 120 || frame.height < 120) return;

    const start = center(startRect);
    const perch = center(perchRect);
    const clearance = Math.max(42, Math.max(targetRect.width, targetRect.height) * .58);
    const path = pathAroundViewport(frame, start, perch, clearance);
    const origin = `${perch.x - targetRect.left}px ${perch.y - targetRect.top}px`;
    const frames = keyframesAlong(path, perch, origin, startRect.width / perchRect.width);
    const animation = target.animate(frames, { duration: 2180, easing: 'linear', fill: 'both' });
    const viewport = window.visualViewport;
    const stop = () => cancel(root);
    const flight = { animation, cleanUp: () => {
      window.removeEventListener('resize', stop);
      viewport?.removeEventListener('resize', stop);
      viewport?.removeEventListener('scroll', stop);
      reducedMotion.removeEventListener?.('change', stop);
    } };
    flights.set(root, flight);
    root.setAttribute('data-flying', 'true');
    window.addEventListener('resize', stop);
    viewport?.addEventListener('resize', stop);
    viewport?.addEventListener('scroll', stop);
    reducedMotion.addEventListener?.('change', stop);
    animation.onfinish = () => {
      if (flights.get(root) === flight) cancel(root);
    };
  }

  function setEnergy(root, value) {
    root.style.setProperty('--voice-energy', String(value));
  }

  function quiet(root) {
    const listen = tracks.get(root);
    if (listen) {
      tracks.delete(root);
      listen.cleanUp();
    } else setEnergy(root, 0);
  }

  function envelopeFor(relativeClipPath) {
    const name = relativeClipPath.split(/[?#]/, 1)[0].split('/').at(-1);
    const levels = window.PortfolioGuideLevels;
    const encoded = levels?.clips?.[name];
    if (!encoded || !levels.rate) return undefined;
    if (!envelopes.has(name)) {
      envelopes.set(name, Uint8Array.from(window.atob(encoded), sample => sample.charCodeAt(0)));
    }
    return { samples: envelopes.get(name), rate: levels.rate };
  }

  function track(root, audio, relativeClipPath) {
    quiet(root);
    if (!audio || typeof relativeClipPath !== 'string' || reducedMotion.matches) return;
    const envelope = envelopeFor(relativeClipPath);
    if (!envelope) return;

    let frame;
    let previousEnergy = 0;
    const listen = { cleanUp };
    const pauseEvents = ['pause', 'waiting', 'seeking'];
    const beginEvents = ['playing', 'seeked'];
    const resetEvents = ['emptied', 'abort'];
    const finishEvents = ['ended', 'error'];
    tracks.set(root, listen);

    function paint() {
      frame = undefined;
      if (tracks.get(root) !== listen) return;
      if (audio.ended || reducedMotion.matches || !root.classList.contains('is-open')) {
        quiet(root);
        return;
      }
      if (audio.paused || audio.seeking) {
        pause();
        return;
      }

      const cursor = Math.max(0, audio.currentTime * envelope.rate - .5);
      const index = Math.floor(cursor);
      const first = envelope.samples[index] || 0;
      const second = envelope.samples[index + 1] || 0;
      const value = Math.round((first + (second - first) * (cursor - index)) / 255 * 1000) / 1000;
      if (value !== previousEnergy) {
        previousEnergy = value;
        setEnergy(root, value);
      }
      frame = window.requestAnimationFrame(paint);
    }

    function begin() {
      if (frame === undefined && !audio.paused && !audio.seeking && audio.readyState >= 2) {
        frame = window.requestAnimationFrame(paint);
      }
    }

    function pause() {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      frame = undefined;
      previousEnergy = 0;
      setEnergy(root, 0);
    }

    function sourceReset() {
      // Reusing the player can deliver these events from the preceding source.
      if (audio.paused || audio.readyState < 2) pause();
    }

    function finish(event) {
      if (event.type === 'ended' && !audio.ended) return;
      if (event.type === 'error' && !audio.error) return;
      if (tracks.get(root) === listen) quiet(root);
    }

    function cleanUp() {
      pause();
      for (const event of pauseEvents) audio.removeEventListener(event, pause);
      for (const event of beginEvents) audio.removeEventListener(event, begin);
      for (const event of resetEvents) audio.removeEventListener(event, sourceReset);
      for (const event of finishEvents) audio.removeEventListener(event, finish);
      reducedMotion.removeEventListener?.('change', finish);
    }

    for (const event of pauseEvents) audio.addEventListener(event, pause);
    for (const event of beginEvents) audio.addEventListener(event, begin);
    for (const event of resetEvents) audio.addEventListener(event, sourceReset);
    for (const event of finishEvents) audio.addEventListener(event, finish);
    reducedMotion.addEventListener?.('change', finish);
    begin();
  }

  window.PortfolioGuideMotion = { fly, cancel, track, quiet };
})();
