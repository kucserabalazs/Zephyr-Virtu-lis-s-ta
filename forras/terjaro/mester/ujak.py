import sys; sys.argv=['x']; from feldolgoz import *
U='/mnt/user-data/uploads/Zephyr Apartman  Osmo 360 mastercop VR/'
T={'korvett-bejarat':'Korvett egyes lakás/Korvett apartman bejárat.jpeg','korvett-teraszajto':'Korvett egyes lakás/Korvett apartman terasz ajtó .jpeg','dingi-terasz':'Dingi kettes lakás/Dingi apartman terasz.jpeg','schooner-bejarat':'Schooner ötös lakás/Schooner Apaprtman bejárati ajtó.jpeg','schooner-terasz':'Schooner ötös lakás/Schooner Apaprtman terasz.jpeg','fregatt-erkely':'Fregatt hármas lakás/Fregatt Apartman teraszon.jpeg'}
if __name__=='__main__':
    for k,v in T.items(): feldolgoz(U+v,k,'uj'); print(k,flush=True)
