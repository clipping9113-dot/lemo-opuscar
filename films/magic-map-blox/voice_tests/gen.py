import sys, glob, time, numpy as np, soundfile as sf, sherpa_onnx as s
t = open('line.txt').read().strip(); w = sys.argv[1]; c = s.OfflineTtsConfig(); c.model.num_threads = 2
if w == 'pocket':
    d = glob.glob('pocket/*')[0]; p = c.model.pocket
    for k, f in dict(lm_flow='lm_flow.onnx', lm_main='lm_main.onnx', encoder='encoder.onnx', decoder='decoder.onnx', text_conditioner='text_conditioner.onnx', vocab_json='vocab.json', token_scores_json='token_scores.json').items(): setattr(p, k, f'{d}/{f}')
    tts = s.OfflineTts(c); a, sr = sf.read('/home/user/lemo-opuscar/films/magic-map/build/p1-long/voice.wav'); a = a if a.ndim == 1 else a.mean(1)
    for seed in (1, 2):
        g = s.GenerationConfig(); g.reference_audio = a[int(11.6 * sr):int(23.4 * sr)].astype(np.float32); g.reference_sample_rate = sr; g.extra = {'temperature': '0.7', 'seed': str(seed)}; t0 = time.time(); r = tts.generate(t, g); sf.write(f'p_{seed}.wav', r.samples, r.sample_rate); print(w, seed, len(r.samples) / r.sample_rate, 'took', round(time.time() - t0, 1))
else:
    d = glob.glob('super/*')[0]; p = c.model.supertonic
    for k, f in dict(duration_predictor='duration_predictor.int8.onnx', text_encoder='text_encoder.int8.onnx', vector_estimator='vector_estimator.int8.onnx', vocoder='vocoder.int8.onnx', tts_json='tts.json', unicode_indexer='unicode_indexer.bin', voice_style='voice.bin').items(): setattr(p, k, f'{d}/{f}')
    tts = s.OfflineTts(c); print('speakers', tts.num_speakers)
    for i in range(tts.num_speakers):
        g = s.GenerationConfig(); g.sid = i; g.num_steps = 16; g.speed = 1.05; g.extra = {'lang': 'en'}; r = tts.generate(t, g); sf.write(f's_{i}.wav', r.samples, r.sample_rate)
