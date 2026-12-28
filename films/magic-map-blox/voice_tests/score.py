import sys,numpy as np,onnxruntime as ort,soundfile as sf
from scipy.signal import resample_poly
_s=None
def mos(a,sr):
    global _s
    if _s is None: o=ort.SessionOptions(); o.intra_op_num_threads=2; _s=ort.InferenceSession('ut/u.onnx',o)
    a=a if a.ndim==1 else a.mean(1); a=resample_poly(a,2,3) if sr==24000 else resample_poly(a,16000,sr); a=(a/np.abs(a).max()*.7).astype(np.float32); n=16000*6
    return float(np.mean([_s.run(None,{'wave':a[i:i+n][None]})[0].item() for i in range(0,max(1,len(a)-24000),n)]))
if __name__=='__main__':
    for f in sys.argv[1:]: a,sr=sf.read(f); print(f'{f:26} {mos(a,sr):.2f}',flush=True)
