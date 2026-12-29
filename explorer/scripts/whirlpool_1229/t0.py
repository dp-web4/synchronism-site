import time; from flow import *
for Re in (35,100):
    fl=rock(Re); erase_rock(fl,-99,99,.05); t=time.time()
    r=fl.run(200*150,[(120,XC+2*D)]); print(Re,'secs',time.time()-t)
    v=r[:,0]/UU; print('late v amp',v[-6000:].min(),v[-6000:].max())
    if Re==100:
        z=v[-12000:]; c=np.where((z[:-1]<0)&(z[1:]>=0))[0]; print('St',D/UU/np.diff(c).mean(), np.diff(c))
    u=fl.U[120,XC+D//2+1:]; print('u<0 bubble length/D from rear',(np.argmax(u>0))/D)
    np.save(f'/tmp/wp_base{Re}.npy',fl.f)
