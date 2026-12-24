# a lakások mért falai a közös térben: a Schooner helye az épület alakjából (közös oldalfalak, közös válaszfal a Dingivel)
from kozos import *; import pickle,json
J=json.load(open('/home/claude/zephyr-virtu-lis-s-ta/weboldal/virtualis-seta/makett/makett.json'))['l']
def illeszt(g,W):
    """lakás saját tere → közös tér: elfordulás és eltolás (x,z)"""
    H=J[g]['hely']; K=[k for k in H if k in W]; A=np.array([[H[k][0],H[k][2]] for k in K]); B=np.array([[W[k]['p'][0],W[k]['p'][2]] for k in K]); ma,mb=A.mean(0),B.mean(0); a=(A-ma)@np.array([1,1j]); b=(B-mb)@np.array([1,1j]); z=np.vdot(a,b); an=np.angle(z); R=np.array([[np.cos(an),-np.sin(an)],[np.sin(an),np.cos(an)]]); err=np.linalg.norm((A-ma)@R.T+mb-B,axis=1); return R,mb-R@ma,float(np.degrees(an)),err
def sokszog(g,R,t): return {n:np.array(p)@R.T+t for n,p in J[g]['szoba'].items()}
if __name__=='__main__':
    W=pickle.load(open('helyek3.pkl','rb')); T={}
    for g in ('korvett','dingi','fregatt','kaloz'):
        R,t,an,err=illeszt(g,W); T[g]=(R,t,an); print(g,'szög %.2f°'%an,'illeszkedés legnagyobb hiba %.3f m'%err.max())
    # épülettengely: a Korvett oldalfalainak iránya
    a=np.radians(T['korvett'][2]); ax=np.array([np.cos(a+np.pi/2),np.sin(a+np.pi/2)]); bx=np.array([np.cos(a),np.sin(a)]); print('hossztengely',ax.round(3),'kereszt',bx.round(3))
    for g in T:
        S=sokszog(g,*T[g][:2]); P=np.concatenate(list(S.values())); print(g,'hossz mentén %.2f … %.2f'%tuple(np.sort([(P@ax).min(),(P@ax).max()])),'| keresztben %.2f … %.2f'%((P@bx).min(),(P@bx).max()))
    for k in ('korvett-bejarat','korvett-teraszajto','dingi-terasz','fedett-bejaro','lepcsohaz','oldal-bejaro','kapu','korvett-terasz','utca','hatso-lepcso','schooner-bejarat','schooner-terasz2'):
        p=W[k]['p'][[0,2]]; print('   %-20s hossz %.2f kereszt %.2f'%(k,p@ax,p@bx))
