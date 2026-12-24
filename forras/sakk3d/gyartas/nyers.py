import trimesh, numpy as np
def nyers(n,minf=.02):
    s=trimesh.load('/home/claude/munka/modell/%s.glb'%n,process=False); g=list(s.geometry.values())[0]; m=trimesh.Trimesh(np.array(g.vertices),np.array(g.faces),process=False); m.merge_vertices(merge_norm=True,merge_tex=True,digits_vertex=6)
    cc=trimesh.graph.connected_components(m.face_adjacency,nodes=np.arange(len(m.faces)),min_len=1); mx=max(len(c) for c in cc); keep=np.concatenate([c for c in cc if len(c)>=minf*mx]); m=trimesh.Trimesh(m.vertices,m.faces[keep],process=False); m.remove_unreferenced_vertices(); return np.array(m.vertices),np.array(m.faces)

def kulso(v,f,rays=40):
    """a kívülről soha nem látható (belső üregben lévő) háromszögek eldobása"""
    from suto import csn; from sugar import Fa
    p=v[f]; c=p.mean(1); fn=np.cross(p[:,1]-p[:,0],p[:,2]-p[:,0]); fn/=np.linalg.norm(fn,axis=1,keepdims=True)+1e-20; L=np.linalg.norm(v.max(0)-v.min(0)); a=Fa(v,f).ao(c,fn,rays,L*2,L*4e-5,.0001); vis=a>.012
    # egy gyűrűnyi ráhagyás
    q=np.zeros(len(v),bool); q[f[vis].reshape(-1)]=True; keep=q[f].any(1); 
    cc=trimesh.graph.connected_components(trimesh.Trimesh(v,f[keep],process=False).face_adjacency,nodes=np.arange(keep.sum()),min_len=1); mx=max(len(x) for x in cc); k2=np.concatenate([x for x in cc if len(x)>.004*mx]); f2=f[keep][k2]; u,i=np.unique(f2,return_inverse=True); print('   kulso: %d -> %d haromszog'%(len(f),len(f2))); return v[u],i.reshape(-1,3)
