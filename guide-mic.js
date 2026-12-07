(() => {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context || !window.Worker || !navigator.mediaDevices?.getUserMedia) return;
  let worker;
  function dispose() {
    worker?.terminate();
    worker = undefined;
  }
  window.addEventListener('pagehide', dispose);

  class LocalRecognition {
    async start() {
      this.active = true;
      this.samples = [];
      this.count = 0;
      this.lastVoice = 0;
      try {
        try { this.context = new Context({ sampleRate: 16000 }); }
        catch { this.context = new Context(); }
        const resumed = this.context.resume();
        const mic = navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true } });
        const [stream] = await Promise.all([mic.then(stream => {
          if (!this.active) stream.getTracks().forEach(track => track.stop());
          else this.stream = stream;
          return stream;
        }), resumed]);
        if (!this.active) return;
        this.source = this.context.createMediaStreamSource(stream);
        this.processor = this.context.createScriptProcessor(2048, 1, 1);
        this.processor.onaudioprocess = event => this.collect(event.inputBuffer.getChannelData(0));
        this.source.connect(this.processor);
        // The output buffer remains silent. Connecting it keeps capture running on Safari.
        this.processor.connect(this.context.destination);
        this.onstart?.();
      } catch (error) {
        if (this.active) this.fail(/NotAllowed|Security/.test(error.name) ? 'not-allowed' : 'audio-capture');
      }
    }

    collect(chunk) {
      if (!this.active || !this.processor) return;
      this.samples.push(chunk.slice());
      this.count += chunk.length;
      let energy = 0;
      for (const sample of chunk) energy += sample * sample;
      const seconds = this.count / this.context.sampleRate;
      if (Math.sqrt(energy / chunk.length) > .005) this.lastVoice = seconds;
      if (seconds >= 14 || (this.lastVoice && seconds - this.lastVoice > 1.15)) this.stop();
    }

    stopCapture() {
      if (this.processor) {
        this.processor.onaudioprocess = null;
        this.processor.disconnect();
        this.processor = null;
      }
      this.source?.disconnect();
      this.source = null;
      this.stream?.getTracks().forEach(track => track.stop());
      this.stream = null;
      if (this.context && this.context.state !== 'closed') this.context.close().catch(() => {});
      this.context = null;
    }

    stop() {
      if (!this.active || this.processing) return;
      if (!this.lastVoice || !this.count) { this.fail('no-speech'); return; }
      const rate = this.context.sampleRate;
      this.stopCapture();
      this.processing = true;
      const raw = new Float32Array(this.count);
      let offset = 0;
      for (const chunk of this.samples) { raw.set(chunk, offset); offset += chunk.length; }
      this.samples = [];
      const samples = rate === 16000 ? raw : Float32Array.from({ length: Math.floor(raw.length * 16000 / rate) },
        (_, index) => raw[Math.floor(index * rate / 16000)]);
      this.onprocessing?.();
      try {
        worker ||= new Worker('guide-asr-worker.js', { type: 'module' });
        worker.onerror = () => this.fail('network');
        worker.onmessage = ({ data }) => {
          if (!this.active) return;
          if (!data.text) { this.fail(data.error || 'no-speech'); return; }
          this.processing = false;
          worker.onmessage = worker.onerror = null;
          this.onresult?.({ results: [Object.assign([{ transcript: data.text }], { isFinal: true })] });
          if (this.active) { this.active = false; this.onend?.(); }
        };
        worker.postMessage({ samples, language: { 'en-US': 'english', 'fr-FR': 'french' }[this.lang] || 'arabic' }, [samples.buffer]);
      } catch { this.fail('network'); }
    }

    fail(reason) {
      this.abort();
      this.onerror?.({ error: reason });
    }

    abort() {
      this.active = false;
      this.stopCapture();
      this.samples = [];
      if (this.processing) dispose();
      this.processing = false;
    }
  }
  window.PortfolioLocalRecognition = LocalRecognition;
})();
