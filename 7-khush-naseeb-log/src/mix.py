"""Voice + ambience + synthesised SFX -> build/mix.wav (48k stereo, ~-14 LUFS). No music: every sound is an effect or ambience."""
import json, subprocess, pathlib, re
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
R = pathlib.Path(__file__).resolve().parent.parent; SR = 48000; TL = json.load(open(R/'src/timeline.json')); N = int(TL['dur']*SR)
(R/'build').mkdir(exist_ok=True); rng = np.random.default_rng(660); TAU = 2*np.pi
def load(f, ch=2): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(R/'assets/audio'/f),'-f','f32le','-ac',str(ch),'-ar',str(SR),'-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,ch).astype(float)
T = lambda d: np.arange(int(d*SR))/SR
noise = lambda d: rng.standard_normal(int(d*SR))
def flt(x, lo=None, hi=None, o=2):
    if lo and hi: s = butter(o,[lo,hi],'band',fs=SR,output='sos')
    elif lo: s = butter(o,lo,'high',fs=SR,output='sos')
    else: s = butter(o,hi,'low',fs=SR,output='sos')
    return sosfilt(s,x,axis=0)
def env(d,a=.005,k=5.): t=T(d); return np.minimum(t/a,1)*np.exp(-k*t)*np.minimum((d-t)/.02,1).clip(0,1)
def sweep(f0,f1,d,p=1): t=T(d); f=f0*(f1/f0)**((t/d)**p); return np.sin(TAU*np.cumsum(f)/SR)
nrm = lambda x: x/(np.abs(x).max()+1e-9)
_ir = np.stack([flt(rng.standard_normal(int(2.2*SR))*np.exp(-3.1*T(2.2)),200,5200) for _ in 'LR'],1); _ir/=np.sqrt((_ir**2).sum(0))
def verb(x, wet=.3):
    x = np.stack([x,x],1) if x.ndim==1 else x; y=np.concatenate([x,np.zeros((int(2.2*SR),2))]); w=np.stack([fftconvolve(x[:,c],_ir[:,c])[:len(y)] for c in (0,1)],1); y[:len(w)]+=w*wet*2; return y
def morph(x, f0, f1, bw=.6, steps=40):  # noise band sweeping f0->f1
    out=np.zeros_like(x); L=len(x); hop=L//steps
    for i in range(steps+1):
        f=f0*(f1/f0)**(i/steps); c=i*hop; w=np.clip(1-np.abs(np.arange(L)-c)/hop,0,1); out+=flt(x,f*(1-bw/2),min(f*(1+bw/2),20000))*w
    return out
# ---------- effects ----------
def boom(f=48,d=2.6): return nrm(sweep(f*2.4,f,d,.22)*env(d,.003,1.9)+.35*flt(noise(d),None,180)*env(d,.003,4)+.12*flt(noise(d),900,4000)*env(d,.001,28))
def hit(f=70,d=1.1): return nrm(sweep(f*2.6,f,d,.3)*env(d,.002,4.6)+.25*flt(noise(d),300,2400)*env(d,.001,22))
def riser(d,f0=180,f1=5200): t=T(d)/d; return nrm(morph(noise(d),f0,f1)*t**2.2+.25*sweep(60,240,d,1.4)*t**2.5)*np.minimum((1-t)*d/.05,1)
def fall(d): t=T(d)/d; return nrm(morph(noise(d),4200,240)*(1-t)**1.6*np.minimum(t/.05,1))
def swish(d=.45,f0=500,f1=3600): t=T(d)/d; return nrm(morph(noise(d),f0,f1,.8,16)*np.sin(np.pi*t)**1.6)
def bell(f,d=2.2,k=2.6,part=((1,1),(2.76,.45),(5.4,.22),(8.9,.1))): t=T(d); return nrm(sum(a*np.sin(TAU*f*r*t+i)*np.exp(-k*(1+.5*i)*t) for i,(r,a) in enumerate(part) if f*r<19000))*np.minimum(t/.002,1)*np.minimum((d-t)/.05,1)
def glint(d=1.2):
    o=np.zeros(int((d+.6)*SR))
    for _ in range(26): p=int(rng.random()*d*SR); b=bell(rng.uniform(2600,8200),.45,11)*rng.uniform(.2,1); o[p:p+len(b)]+=b[:len(o)-p]
    return nrm(o)
def click(f=1900): return nrm(np.sin(TAU*f*T(.06))*env(.06,.001,90)+.5*flt(noise(.06),2500,9000)*env(.06,.0005,160))
def pop(f0=320,f1=900): return nrm(sweep(f0,f1,.13)*env(.13,.003,22))
def coin(): f=rng.uniform(3300,4600); return bell(f,.55,9,((1,1),(1.47,.7),(2.09,.5),(2.56,.3)))
def clink(): return bell(rng.uniform(1500,2100),1.3,4,((1,1),(1.52,.6),(2.41,.5),(3.9,.25)))
def creak(d=1.6): t=T(d); f=130+45*np.sin(TAU*.6*t)+18*np.sin(TAU*2.1*t); s=((np.cumsum(f)/SR)%1)*2-1; return nrm(flt(s*(.6+.4*rng.random(len(t))),350,2200)*np.sin(np.pi*t/d)**1.2)
def step(soft=0): return nrm(sweep(120,62,.2)*env(.2,.004,26)+(.35 if soft else .8)*flt(noise(.2),250,1400 if soft else 3000)*env(.2,.006,34))
def cloth(d=.7,lo=700,hi=5200): t=T(d); m=.4+.6*np.abs(flt(rng.standard_normal(len(t)),None,14))*18; return nrm(flt(noise(d),lo,hi)*np.sin(np.pi*t/d)**.8*np.clip(m,0,2))
def buzz(d=.36): t=T(d); return nrm(np.sign(np.sin(TAU*165*t))*.5+np.sin(TAU*165*t))*np.minimum(np.minimum(t/.02,1),(d-t)/.03)
def bird(f=3000,n=3):
    o=[]
    for i in range(n): d=rng.uniform(.06,.13); g=f*rng.uniform(.85,1.25); o+=[sweep(g,g*rng.uniform(1.15,1.5),d)*np.sin(np.pi*T(d)/d)**1.3,np.zeros(int(rng.uniform(.03,.09)*SR))]
    return nrm(np.concatenate(o))
def wings(d=1.8,r=13): t=T(d); return nrm(flt(noise(d),260,2600)*np.maximum(0,np.sin(TAU*r*t))**3*np.exp(-1.5*t)*np.minimum(t/.03,1))
def clasp(): return nrm(flt(noise(.25),400,2600)*env(.25,.002,24)+.7*sweep(220,110,.25)*env(.25,.002,22))
def drone(d): t=T(d); return nrm((np.sin(TAU*46*t)+.7*np.sin(TAU*49.2*t)+.4*np.sin(TAU*69*t))*(.8+.2*np.sin(TAU*.7*t))+.7*flt(noise(d),90,320))*np.minimum(np.minimum(t/1.2,1),(d-t)/.25).clip(0,1)
def shield(): d=2.4; t=T(d); return nrm(bell(310,d,2.2,((1,1),(1.51,.8),(2.3,.6),(3.7,.4),(5.9,.2)))+.9*sweep(150,45,d,.2)*env(d,.002,4)+.4*flt(noise(d),2000,9000)*env(d,.001,12))
def shatter():
    o=.5*flt(noise(1.1),1800,12000)*env(1.1,.001,9)
    for _ in range(20): p=int(rng.random()**2*.6*SR); b=bell(rng.uniform(2200,7000),.3,16)*rng.random(); o[p:p+len(b)]+=b[:len(o)-p]
    return nrm(o)
def beat(): a=hit(46,.5); o=np.zeros(int(.8*SR)); o[:len(a)]+=a; p=int(.27*SR); o[p:p+len(a)]+=a*.65; return nrm(flt(o,None,190))
def drop(): d=.3; return nrm(sweep(620,1750,d,.5)*env(d,.002,20))
def cricket(d):
    t=T(d); o=np.zeros(len(t))
    for f,r,ph in ((4100,.9,0),(4550,.63,.4)): o+=np.sin(TAU*f*t)*(np.maximum(0,np.sin(TAU*28*t))**2)*(((t*r+ph)%1)<.34)
    return nrm(o)*np.minimum(np.minimum(t/1,1),(d-t)/1).clip(0,1)
def swell(d,lo=300,hi=2600): t=T(d)/d; return nrm(flt(noise(d),lo,hi)*np.sin(np.pi*t)**2)
def breath(d=1.5): t=T(d)/d; return nrm(flt(noise(d),500,1900)*np.sin(np.pi*t)**2*(1-.4*t))
def flutter(d=1.6): t=T(d); return nrm(flt(noise(d),200,900)*(.5+.5*np.sin(TAU*7*t+2*np.sin(TAU*1.3*t)))*np.sin(np.pi*t/d))
def page(): return nrm(np.concatenate([cloth(.22,1500,9000),cloth(.14,2500,11000)*.7]))
# ---------- buses ----------
fx=np.zeros((N,2)); amb=np.zeros((N,2)); vo=np.zeros(N); log=[]
def put(name,t,x,db=-12,pan=0,wet=.18,bus=None):
    x=verb(np.asarray(x),wet) if wet else (np.stack([x,x],1) if x.ndim==1 else x); g=10**(db/20); th=(pan+1)*np.pi/4; x=x*g*np.array([np.cos(th),np.sin(th)])*1.414
    p=int(t*SR); b=fx if bus is None else bus
    if p<0: x=x[-p:]; p=0
    e=min(N,p+len(x)); b[p:e]+=x[:e-p]; log.append((round(t,2),name))
def bed(name,a,b,x,db,fi=1.,fo=1.):
    n=int((b-a)*SR); L=len(x); xf=int(.8*SR); o=np.zeros((n+L,2)); w=np.ones(L); w[:xf]=np.sin(np.linspace(0,np.pi/2,xf)); w[-xf:]=np.cos(np.linspace(0,np.pi/2,xf)); p=0
    while p<n: o[p:p+L]+=x*w[:,None]; p+=L-xf
    o=o[:n]; t=np.arange(n)/SR; o*=(np.minimum(np.minimum(t/fi,1),((b-a)-t)/fo).clip(0,1)*10**(db/20))[:,None]; q=int(a*SR); amb[q:q+n]+=o[:N-q]; log.append((a,'bed '+name))
S=TL['scenes']; wind=load('wind.mp3'); wind/=np.abs(wind).max(); crowd=load('crowd.mp3'); crowd/=np.abs(crowd).max(); whoosh=load('whoosh.mp3'); whoosh/=np.abs(whoosh).max()
narr=load('narration_usman.mp3',1)[:,0]
for a,b,d in TL['cuts']:
    s=narr[int(a*SR):int(b*SR)].copy(); f=int(.018*SR); s[:f]*=np.linspace(0,1,f); s[-f:]*=np.linspace(1,0,f); q=s[np.abs(s)>.02]; s*=np.clip(.125/np.sqrt((q**2).mean()),.75,1.75); p=int(d*SR); vo[p:p+len(s)]+=s
# ---------- ambience, one bed per place ----------
st=lambda lo,hi,d=9: np.stack([nrm(flt(noise(d),lo,hi)) for _ in 'LR'],1)
bed('desert wind',.0,17.1,wind,-13,1.5,1.); bed('low heat rumble',5,16.6,st(30,95),-19,3,1.5); bed('cosmic air',16.4,25.9,st(180,900),-34,1,.8)
bed('palace murmur',26.5,35.1,crowd,-16,1.2,.8); bed('room air',35.5,44.1,st(90,420),-33); bed('evening breeze',44.6,52.4,wind,-20); bed('garden breeze',53,62.3,wind,-23)
bed('cold hall',63,72.6,st(50,200),-25); bed('night street',73.2,S[7]+5.4,wind,-22); bed('warm hush',S[7]+5.1,83,st(200,1100),-37); bed('desert night',84.2,93.9,wind,-18,1.5,1.2)
bed('cosmic air 2',93.6,99.2,st(160,800),-34); bed('open night',99,111.3,wind,-20,1.5,1.5); bed('last air',110.8,119.7,st(150,700),-33,1.5,3)
# ---------- hook ----------
put('dark drone',.1,drone(3.2),-15,0,.3); put('riser to title',.45,riser(1.7),-13); put('QAYAMAT boom',2.15,boom(44,3),-3.5,0,.4); put('title crack',2.17,shatter(),-21,0,.3)
put('sun flare swell',4.0,swell(2.4),-21); put('QAYAMAT tick',5.5,hit(82),-15)
for i in range(9): put('crowd footfall',5.6+i*.36+rng.random()*.08,step(1),-25,rng.uniform(-.8,.8),.35)
put('heat swell',6.8,riser(2.4,120,1400),-20); put('saya nahi drop',9.5,boom(38,2),-13,0,.4); put('heartbeat',9.9,beat(),-13); 
for i in range(7): put('seven light up',11.05+i*.17,bell([1046,1174,1318,1396,1568,1760,1975][i],1.4,4),-24,-.75+i*.25,.5)
put('light beam opens',13.5,swell(2.4,700,5200),-22,0,.4); put('glint',13.9,glint(),-27,0,.4); put('swoosh to intro',15.95,whoosh,-13)
# ---------- intro ----------
t0=S[1]; put('emblem boom',t0+.05,boom(58,1.8),-13)
sym=[('scale clink',clink,-18),('mat rustle',lambda:cloth(.6),-20),('minaret bell',lambda:bell(784,1.6,3),-22),('clasp',clasp,-16),('shield ting',lambda:bell(1240,.9,6,((1,1),(1.5,.8),(2.6,.5))),-20),('coin',coin,-18),('water drop',drop,-17)]
for i,(n,f,g) in enumerate(sym): q=t0+.9+i*.62; put('icon '+n,q,f(),g,np.sin(i/7*TAU)*.6,.35); put('count click',q,click(1500+i*110),-23,0,.08); put('icon swish',q-.12,swish(.3,900+i*200,3000+i*300),-26,np.sin(i/7*TAU)*.7,.1)
put('title sparkle',t0+1.2,glint(.8),-29,0,.4); put('SAAT hit',20.31,hit(66),-14); put('riser to 1',S[2]-1.5,riser(1.5,260,6000),-19)
for i in range(7): put('icon re-pulse',t0+5.9+i*.38,bell([523,587,659,698,784,880,1046][i],1.3,4.5),-24,np.sin(i/7*TAU)*.6,.5)
# ---------- number stingers: each one pitched and textured differently ----------
for k in range(1,8):
    q=S[k+1]; put(f'number {k} sub hit',q+.13,boom([0,50,54,47,57,41,52,44][k],1.7),-9,0,.3); put('number tail',q+.14,[None,clink,lambda:bell(523,1.8,3),lambda:bell(659,2,2.6),clasp,shatter,coin,lambda:bell(392,2.4,2)][k](),-20,0,.5)
    put('ring sweep',q+.3,swish(.75,400+90*k,2200+200*k),-23,.3*(-1)**k,.2); put('word pop',q+.54,pop(240+25*k,620+50*k),-19); put('card out',q+1.4,fall(.55),-21,0,.15); put('hud tick',q+2.0,click(2300),-27,-.6,.05)
    if k<7: put('flash swell',S[k+2]-.75,riser(.75,700,7000),-21)
# ---------- 1 ruler ----------
q=S[2]; put('chain rattle',q+1.55,clink(),-19,0,.4); put('chain rattle',q+1.8,clink(),-23,.1,.4); put('beam creak',q+2.1,creak(1.5),-22,0,.4)
for i in range(8): put('petitioner step',q+1.8+i*.28,step(),-23,(-.7 if i%2 else .7)*(1-i/12),.4)
put('scale creak back',q+4.0,creak(2.2),-20,0,.4); put('pan clink',q+5.1,clink(),-19,-.4,.4); put('pan settle',q+5.9,clink(),-18,.4,.4); put('balance ring',q+6.2,bell(880,2.6,1.9),-17,0,.6); put('chip pop',q+6.5,pop(),-18); put('justice light',q+6.0,swell(2.2,800,6000),-25)
# ---------- 2 young man ----------
q=S[3]
for b in (1.62,2.12,2.6): put('phone buzz',q+b,buzz(),-21,-.7,.1)
put('mat unroll',q+1.5,cloth(1.1,400,3800),-15,.1,.2)
for i in range(5): put('bare step',q+1.7+i*.27,step(1),-21,-.4+i*.1,.2)
put('phone off',q+3.1,sweep(1200,380,.2)*env(.2,.004,10),-22,-.7,.1)
for b,db in ((3.55,-22),(5.05,-23),(5.8,-20),(8.2,-22)): put('garment rustle',q+b,cloth(.75,900,6500),db,.1,.2)
put('forehead on mat',q+6.55,step(1),-18,.2,.2)
for i,b in enumerate((3.4,4.4,5.3,6.1,7.1,7.7,8.3)): put('dawn bird',q+b,bird(2600+rng.random()*1700,2+i%3),-28,rng.uniform(-.9,.9),.6)
put('sunrise swell',q+5.2,swell(3.2,300,3000),-22,0,.4)
# ---------- 3 masjid ----------
q=S[4]
for i in range(15): put('walk step',q+1.4+i*.4,step(),-22,-.55+i*.04,.25)
for i in range(4): put('pigeon coo',q+2.0+i*.33,flt(sweep(360,300,.24)*np.sin(np.pi*T(.24)/.24),None,900),-27,.5,.4)
put('heart glow',q+3.0,swell(1.1,500,3000),-22,-.3); 
for b in (3.3,4.51,5.72,6.93): put('heartbeat',q+b,beat(),-14,-.25,.15)
put('light thread',q+4.0,sweep(700,1700,1.4)*np.sin(np.pi*T(1.4)/1.4)**2+.3*np.pad(glint(.8),(0,0))[:int(1.4*SR)],-26,.1,.5); put('pigeons take off',q+3.62,wings(2.2),-16,.5,.3); put('pigeons far',q+4.6,wings(1.8,10),-23,.8,.5); put('dome chime',q+5.4,bell(698,2.6,1.8),-23,.3,.7)
# ---------- 4 friends ----------
q=S[5]
for i in range(8): put('friend A step',q+1.1+i*.42,step(),-23,-.75+i*.07,.2); put('friend B step',q+1.3+i*.42,step(1),-22,.75-i*.07,.2)
put('leaves',q+2.2,flutter(1.8),-23,-.6,.2); put('handclasp',q+4.95,clasp(),-10,0,.2); put('sleeve',q+5.05,cloth(.5),-22); put('palm pat',q+5.75,clasp(),-19,.1,.2)
put('love bloom',q+5.9,swell(1.6,600,4200),-20,0,.4); put('heart chime',q+6.0,bell(988,2.2,2.4),-21,-.2,.6); put('heart chime 2',q+6.18,bell(1318,2,2.6),-24,.2,.6); put('chip pop',q+7.1,pop(380,1100),-19); put('leaves',q+7.4,flutter(1.6),-24,.5,.2)
# ---------- 5 temptation ----------
q=S[6]; put('temptation drone',q+1.8,drone(4.6),-13,-.2,.2); put('door opens',q+2.0,creak(1.3),-20,-.6,.5)
for i in range(6): put('luring coin',q+2.6+i*.55,coin(),-25,-.7+i*.05,.5)
put('red pull',q+4.2,riser(2.1,140,2600),-17,-.3); 
for b in (4.6,5.35): put('tense heartbeat',q+b,beat(),-12,0,.1)
put('shield impact',q+6.35,shield(),-9,0,.4); put('tendrils shatter',q+6.45,shatter(),-17,-.6,.4); put('light door',q+6.7,swell(2.4,500,5200),-20,.5,.4)
for i in range(6): put('walks away',q+8.25+i*.38,step(),-20,.05+i*.12,.35)
# ---------- 6 charity ----------
q=S[7]
for i in range(6): put('quiet step',q+1.1+i*.42,step(1),-22,-.7+i*.1,.2)
put('coat rustle',q+3.3,cloth(.8,600,4200),-18); put('dog far',q+2.5,flt(sweep(420,300,.16)*env(.16,.01,8),None,1200),-34,.8,1.2); put('close-up swoosh',q+4.85,swish(.7,300,2400),-14)
c=q+5.25; put('sleeve in',c+.05,cloth(.6),-20,.4); put('hidden hand pop',c+.5,pop(200,480),-20,-.5); put('muffled "?"',c+.95,hit(95,.5),-20,-.5)
for i in range(9): put('coin in palm',c+.95+i*.3,coin(),-21-abs(i-4)*.6,rng.uniform(-.2,.2),.25)
put('reward glow',c+2.0,swell(2,900,6000),-25)
# ---------- 7 tears ----------
q=S[8]; put('crickets',q+1.6,cricket(4.6),-31,.5,.3); put('crickets L',q+2.0,cricket(4.0),-35,-.7,.3); put('shooting star',q+2.2,swish(1.0,5200,1400),-26,.3,.6); put('hands raise',q+2.6,cloth(.9,800,4600),-23); put('soft light',q+3.0,swell(2.6,400,2600),-23,0,.5)
c=q+5.95; put('breath in',c+.15,breath(1.2),-21); 
for b in (.4,1.7,3.0): put('slow heartbeat',c+b,beat(),-15,0,.1)
put('tear forms',c+1.0,bell(1568,1.8,3),-25,.1,.7); put('tear drop',c+2.35,drop(),-14,.2,.7); put('tear drop 2',c+3.7,drop(),-19,.25,.8); put('breath out',c+3.3,breath(1.5),-23)
# ---------- recap ----------
q=S[9]; put('recap swoosh',q-.35,whoosh,-15); put('recap low',q+.05,boom(55,1.6),-14)
for i in range(7): put('card flip',q+.5+i*.3,page(),-19,-.6+i*.2,.15); put('card land',q+.62+i*.3,hit(120+i*14,.3),-22,-.6+i*.2,.15)
put('hadith seal',q+2.95,hit(60,1.2),-13); put('seal shimmer',q+3.05,glint(1),-27,0,.4)
# ---------- ending ----------
q=S[10]; put('night opens',q-.4,swish(.9,300,1800),-19)
for i in range(7): put('orb wakes',q+1.5+i*.22,bell([659,740,831,880,988,1109,1245][i],1.6,3.6),-27,-.7+i*.23,.6)
put('question tone',q+4.0,hit(74,.9),-17); put('self breath',q+5.6,breath(1.3),-24); put('dawn rises',q+6.6,riser(2.0,200,3400),-21); put('dawn bloom',q+8.5,swell(3,400,4200),-20,0,.5)
for i in range(9): put('step into light',q+7.4+i*.43,step(),-21-i*.8,.05*(-1)**i,.3+i*.05)
put('FAISLA hit',108.3,hit(58,1.3),-14); put('dawn bird',q+9.6,bird(3100,3),-29,.6,.7); put('dawn bird',q+10.6,bird(2700,2),-30,-.6,.7)
# ---------- dua ----------
q=S[11]; put('dua air',q-.3,swell(2.6,250,1800),-21,0,.5); put('ALLAH warm bell',q+.3,bell(294,4,1.1,((1,1),(2,.4),(3,.15))),-15,0,.8); put('line 2',q+.75,swish(.6,900,2600),-28); put('line 3',q+1.15,swish(.6,1100,3000),-28)
put('AMEEN bloom',q+3.0,swell(3,500,4600),-19,0,.6); put('AMEEN bell',q+3.2,bell(440,4.4,1,((1,1),(2,.4),(3,.18),(4.1,.08))),-14,0,.9); put('AMEEN shimmer',q+3.4,glint(1.6),-27,0,.7)
for i in range(3): put('last heartbeat',q+4.3+i*1.43,beat(),-18-i*4,0,.2)
# ---------- duck, sum ----------
vo=flt(vo,75); w=int(.35*SR); lvl=np.sqrt(np.maximum(fftconvolve(vo**2,np.hanning(w)/np.hanning(w).sum(),'same'),0))
on=np.zeros(N)
for g in TL['groups']: on[int((g['w'][0]['s']-.1)*SR):int((g['w'][-1]['e']+.12)*SR)]=1
k=int(.16*SR); on=np.convolve(on,np.ones(k)/k,'same')
vo*=np.clip((.13/np.maximum(lvl,.02))**.6,.7,2.3)*np.minimum(1,.3+on)  # level the soft sentence endings
DF,DA=.76,.55; vo*=.8; voc=np.stack([vo,vo],1); mix=voc+fx*(1-DF*on)[:,None]+amb*(1-DA*on)[:,None]
t=np.arange(N)/SR; mix*=np.clip((TL['dur']-t)/1.2,0,1)[:,None]
def wav(x,f): subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ac','2','-ar',str(SR),'-i','-','-c:a','pcm_s24le',str(R/'build'/f)],input=x.astype(np.float32).tobytes(),check=True)
wav(mix*.5,'raw.wav'); wav((fx*(1-DF*on)[:,None]+amb*(1-DA*on)[:,None])*.5,'nofx_voice.wav'); wav(voc*.5,'voice.wav')
r=subprocess.run(['ffmpeg','-hide_banner','-i',str(R/'build/raw.wav'),'-af','loudnorm=print_format=json','-f','null','-'],capture_output=True,text=True).stderr; I=float(re.search(r'"input_i" : "(.*?)"',r)[1])
subprocess.run(['ffmpeg','-y','-v','error','-i',str(R/'build/raw.wav'),'-af',f'volume={-13.8-I}dB,aresample=192000,alimiter=limit=0.82:attack=3:release=80:level=0,aresample={SR}','-c:a','pcm_s24le',str(R/'build/mix.wav')],check=True)
# stems at the same gain: video without voice + this voice track from 0:00 = the full mix
for a,b in (('nofx_voice','stem_fx'),('voice','stem_voice')): subprocess.run(['ffmpeg','-y','-v','error','-i',str(R/f'build/{a}.wav'),'-af',f'volume={-15.3-I}dB,aresample=192000,alimiter=limit=0.65:attack=3:release=80:level=0,aresample={SR}','-c:a','pcm_s24le',str(R/f'build/{b}.wav')],check=True)
log.sort(); (R/'build/sfx_log.txt').write_text('\n'.join(f'{a:7.2f}  {b}' for a,b in log)); print(len(log),'cues,',len({b for a,b in log}),'distinct names; raw LUFS',I)
