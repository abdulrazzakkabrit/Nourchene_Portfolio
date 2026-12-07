// Download the multilingual recognizer only when this fallback is needed.
// Only model files are requested. The recorded samples stay in this worker.
let model;
async function recognizer() {
  const { env, pipeline } = await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/transformers.min.js');
  env.allowLocalModels = false;
  env.backends.onnx.wasm.numThreads = 1;
  env.backends.onnx.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.14.0/dist/';
  return pipeline('automatic-speech-recognition', 'Xenova/whisper-tiny', {
    revision: '5332fcc35e32a33b86612b9a57a89be7906102b1', quantized: true
  });
}
self.onmessage = async ({ data }) => {
  try {
    model ||= recognizer();
    const transcribe = await model;
    const result = await transcribe(data.samples, {
      language: data.language, task: 'transcribe', max_new_tokens: 96, do_sample: false
    });
    self.postMessage({ text: result.text.trim() });
  } catch {
    model = undefined;
    self.postMessage({ error: 'network' });
  }
};
