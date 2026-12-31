"""Synthesises music + effects and mixes them under the voice. Needs numpy + ffmpeg."""
import numpy as np,subprocess,wave,os
D=os.path.dirname(os.path.abspath(__file__));SR=44100;DUR=74.2;N=int(SR*DUR);rng=np.random.default_rng(3)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',D+'/voice.mp3','-ar',str(SR),'-ac','1','-f','s16le','-'],capture_output=True,check=True).stdout,np.int16)/32768
v=np.pad(v,(0,max(0,N-len(v))))[:N];m=np.zeros(N);fx=np.zeros(N)
def add(b,t,x,g=1):
    i=int(t*SR);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
T=lambda d:np.arange(int(d*SR))/SR
f=lambda n:440*2**((n-69)/12)
def note(n,d,k=3):t=T(d);return (np.sin(2*np.pi*f(n)*t)+.35*np.sin(4*np.pi*f(n)*t)*np.exp(-4*t)+.1*np.sin(6*np.pi*f(n)*t)*np.exp(-8*t))*np.exp(-k*t)*np.minimum(1,t/.006)
def pad(n,d):
    t=T(d);e=np.minimum(1,t/.6)*np.minimum(1,(d-t)/.6);return sum(np.sin(2*np.pi*f(n)*q*t+q)for q in(.997,1,1.004))*e/3
# minor progression; brighter for the secret-chat part, sparse for the sad part, low drone for the ending
Am,F_,C,G,Dm,E=[57,60,64],[53,57,60],[55,60,64],[55,59,62],[50,57,62],[52,56,59]
t=0;i=0;bar=2.4
while t<64.4:
    ch=[Am,F_,C,G,Am,Dm,F_,E][i%8]
    for n in ch:add(m,t,pad(n,bar+.6),.10)
    add(m,t,pad(ch[0]-12,bar+.6),.14)
    sad=31<t<41 or 48<t<58.5
    for j in range(4 if sad else 8):
        st=bar/(4 if sad else 8);n=ch[[0,1,2,1,2,1,0,1][j]]+12;add(m,t+j*st,note(n,1.6),.085 if sad else .07)
    t+=bar;i+=1
for q in(33,45,46):add(m,64.4,pad(q,9.4),.13)
m*=np.where(np.arange(N)/SR<64.4,1,1)
def noise(d,lo,hi):
    x=np.fft.rfft(rng.standard_normal(int(d*SR)));q=np.fft.rfftfreq(int(d*SR),1/SR);x[(q<lo)|(q>hi)]=0;x=np.fft.irfft(x,int(d*SR));return x/np.abs(x).max()
def whoosh(t,g=.12,d=.4):add(fx,t-d/2,noise(d,300,3500)*np.sin(np.pi*np.linspace(0,1,int(d*SR)))**2,g)
def pop(t,g=.13,a=500,b=1000):u=T(.09);add(fx,t,np.sin(2*np.pi*(a*u+(b-a)*u*u/.18))*np.exp(-28*u),g)
def ding(t,g=.1):add(fx,t,note(88,.7,7),g);add(fx,t+.09,note(93,.8,7),g)
def boom(t,g=.4):u=T(1.2);add(fx,t,np.sin(2*np.pi*(38*u+9*(1-np.exp(-9*u))))*np.exp(-4*u),g)
for k in(0,1.1,2.2,3.3):u=T(.55 if k<3 else .1);add(fx,k+.02,np.sign(np.sin(2*np.pi*150*u))*.3*np.sin(np.pi*np.minimum(1,u/.03)/2)+.4*np.sin(2*np.pi*150*u),.07)
whoosh(3.92);ding(4.1)
for s in(6.12,8.98,11.62,16.08,18.48,20.58,23.52,27.1,31.55,35.55,41.36,45.06,48.5,53.65):whoosh(s,.07)
for k in range(9):pop(9.05+k*.27,.06,600+60*(k%3),1100)
pop(16.6)
for k in range(5):whoosh(16.9+k*.21,.06,.22)
add(fx,19.25,noise(.07,80,900)*np.exp(-40*T(.07)),.4)                        # phone slapped down
for k in np.arange(21.8,23,.085):add(fx,k,noise(.02,1500,6000),.035)         # typing
whoosh(23.08,.12,.25)
boom(29.8,.3)
for k in np.arange(31.7,35.4,.25):add(fx,k,noise(.03,1800,5000)*np.exp(-150*T(.03)),.1) # clock
add(fx,36.95,note(96,.3,18),.06)
for k in np.arange(40.2,41.2,.36):add(fx,k,noise(.06,80,500)*np.exp(-50*T(.06)),.14)
for k in np.arange(41.45,42.9,.31):add(fx,k,noise(.07,60,600)*np.exp(-45*T(.07)),.26)
for a,b in((45.1,46.3),(47.6,48.45)):x=noise(b-a,700,2800);add(fx,a,x*np.minimum(1,np.minimum(np.linspace(0,8,len(x)),np.linspace(8,0,len(x)))),.045)
pop(48.75);pop(49.05);ding(55.3,.05)
for k in(59.6,60.35,61.1,61.85):boom(k,.22);boom(k+.17,.15)
for k in np.arange(62.4,63.3,.08):add(fx,k,note(100,.06,50),.05)            # rattling cup
boom(63.35,.5);whoosh(64.4);pop(65.85);boom(67.45,.45);boom(68.5,.5);ding(68.55,.12);boom(70.88,.4);boom(72.9,.5)
def ed(x,w=.12):  # smoothed voice level → ducking
    k=int(w*SR);return np.convolve(np.abs(x),np.ones(k)/k,'same')
duck=1-.55*np.clip(ed(v,.3)/.05,0,1);fade=np.minimum(1,(DUR-np.arange(N)/SR)/1.0)
fx*=np.where((np.arange(N)/SR>67)&(np.arange(N)/SR<72.7),.38,1)
mix=v*.95+(m*.6*duck+fx*.8)*fade;mix/=max(1,np.abs(mix).max()/.97)
os.makedirs(D+'/out',exist_ok=True)
with wave.open(D+'/out/mix.wav','wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes())
print('voice rms',np.sqrt((v**2).mean()).round(3),'bed rms',np.sqrt((((m*.6*duck)+fx*.8)**2).mean()).round(3))
sp=ed(v,.2)>.03
for a in range(0,72,12):
    k=sp&(np.arange(N)/SR>=a)&(np.arange(N)/SR<a+12);print(f'{a:2d}s voice over bed: {20*np.log10(np.sqrt((v[k]**2).mean()*.9)/np.sqrt(((m*.6*duck+fx*.8)[k]**2).mean())):.1f} dB')
