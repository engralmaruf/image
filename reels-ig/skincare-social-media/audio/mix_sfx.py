import sys, json, wave, numpy as np
sys.path.insert(0,'/home/user/sfxwork/scripts')
from proc import load, save, SR
LIB='/home/user/sfxwork/proc/'
ev=json.load(open(sys.argv[1])); voice=load(sys.argv[2]); out=sys.argv[3]
END=ev['END']; mix=np.zeros((int(END*SR)+SR,2),np.float32); mix[:len(voice)]+=voice
cache={}
def fx(n):
    if n not in cache: cache[n]=load(LIB+n+'.wav')
    return cache[n]
def place(n,t,db,align='start',rate=1.0):
    a=fx(n)
    if rate!=1.0:
        idx=np.arange(0,len(a)-1,rate); a=np.stack([np.interp(idx,np.arange(len(a)),a[:,c]) for c in (0,1)],1)
    off=0
    if align=='peak':
        k=441; e=np.abs(a).max(1); e=e[:len(e)//k*k].reshape(-1,k).max(1); off=int(e.argmax()*k)
    s=int(t*SR)-off; g=10**(db/20)
    if s<0: a=a[-s:]; s=0
    a=a[:len(mix)-s]; mix[s:s+len(a)]+=a*g
# hook + turn
place('cinematic_boom',0.0,-15)
place('bright_sparkle',3.75,-17)
place('ui_popup_blip',6.75,-20)
# scene transitions: whoosh peak on the cut
sw=['deep_heavy','airy_fast','soft_swish','airy_fast','soft_swish','deep_heavy']
for t,n in zip(ev['swishes'],sw): place(n,t,-15 if n!='soft_swish' else -13,align='peak')
# card pops, small pitch variation
rates=[1.0,0.92,1.08,0.97,1.04]
for i,t in enumerate(ev['pops']):
    if abs(t-17.25)<1e-3: continue
    place('bubble_soft',t,-15,rate=rates[i%len(rates)])
# click on the post button, typing ticks in the comment box
place('mouse_click',17.25,-12)
for t in ev['ticks']:
    if abs(t-17.25)<1e-3: continue
    place('ui_tap_soft',t,-14)
place('checkmark_confirm',24.45,-14)
mix=mix[:int(END*SR)]
f=int(0.3*SR); mix[-f:]*=np.linspace(1,0,f)[:,None]
save(mix,out)
