"""Maps the narration (word times measured from the recording) onto the 2-minute edit and builds caption groups."""
import json,os
H=os.path.dirname(os.path.abspath(__file__))
# (roman word, start, end) measured in assets/audio/narration_usman.mp3 ; '*' = red keyword
SEG=[ # src_in, src_out, dest, words
(0,2.24,2.2,"Kya 0 0.26|aap 0.26 0.56|ne 0.56 0.72|kabhi 0.72 1.1|socha 1.1 1.82|hai? 1.82 2.02"),
(2.99,4.52,5.41,"*Qayamat 3.08 3.52|ke 3.52 3.64|us 3.64 3.92|din, 3.92 4.3"),
(5.06,13.63,7.08,"jab 5.15 5.32|*Allah 5.32 5.8|ke 5.8 5.94|siwaye 5.94 6.4|koi 6.68 6.9#|*saya 6.9 7.24|nahi 7.24 7.38|hoga, 7.38 7.9#|toh 8.39 8.46|woh 8.46 8.52|saat 8.52 9|*khush_naseeb 9 9.68|log 9.68 9.94#|kaun 10.2 10.4|honge 10.4 10.8#|jinhein 11.12 11.36|*Allah 11.36 11.76|apna 11.76 12.08#|*saya 12.08 12.56|ata 12.56 12.72|farmayega? 12.72 13.41"),
(15.2,20.6,17.41,"Rasool 15.29 15.5|Allah 15.5 15.86|ﷺ 15.86 17.34|ne 17.34 17.64|humein 17.95 18.12#|*saat 18.12 18.66|aise 18.66 18.96|logon 18.96 19.3|ke 19.3 19.42|baare 19.42 19.66#|mein 19.66 19.74|bataya 19.74 20.14|hai. 20.14 20.38"),
(21.74,22.22,26.15,"Pehla: 21.83 22"),
(22.92,27.38,28,"*Insaf 23.01 23.42|karne 23.42 23.86|wala 23.86 24.12|hukmaran, 24.12 24.64#|jo 25.04 25.16|har 25.16 25.58|haal 25.58 25.86|mein 25.86 26.04|*insaf 26.04 26.6#|karta 26.6 26.98|hai. 26.98 27.16"),
(28.16,28.86,35.4,"Doosra: 28.25 28.64"),
(29.4,33.66,37.25,"Woh 29.49 29.56|naujawan 29.56 30.26#|jo 30.58 30.68|apni 30.68 30.94|*jawani 30.94 31.46#|*Allah 31.46 31.92|ki 31.92 32.1|*ibadat 32.1 32.64#|mein 32.64 32.76|guzarta 32.76 33.24|hai. 33.24 33.44"),
(34.48,35.04,44.5,"Teesra: 34.57 34.82"),
(35.65,39.1,46.35,"Woh 35.74 35.82|shakhs 35.82 36.3#|jiska 36.64 36.84|*dil 36.84 37.24|*masjidon 37.24 37.78#|se 37.78 37.94|juda 37.94 38.34|rehta 38.34 38.64|hai. 38.64 38.88"),
(39.84,40.52,52.7,"Chautha: 39.93 40.3"),
(40.97,46.34,54.55,"Do 41.06 41.26|aise 41.26 41.64|log 41.64 42.06#|jo 42.27 42.4|sirf 42.4 42.84|*Allah 42.84 43.28#|ki 43.28 43.44|*raza 43.44 43.68|ke 43.68 43.86|liye 43.86 44.12#|ek 44.41 44.56|doosre 44.56 44.92|se 44.92 45.08#|*mohabbat 45.08 45.6|karte 45.6 45.94|hain. 45.94 46.12"),
(47.05,47.76,62.65,"Paanchwa: 47.14 47.54"),
(48.2,53.92,64.5,"Woh 48.29 48.4|shakhs 48.4 48.86#|jise 49.17 49.36|*gunah 49.36 49.74|ki 49.74 49.86|*dawat 49.86 50.32|mile, 50.32 50.64#|magar 50.97 51.08|woh 51.08 51.26|kahe: 51.26 51.6#|Main 52.36 52.48|*Allah 52.48 52.9|se 52.9 53.06|*darta 53.06 53.48|hoon. 53.48 53.7"),
(54.79,55.38,73,"Chhata: 54.88 55.16"),
(55.88,61.32,74.85,"Woh 55.97 56.08|jo 56.56 56.68|itni 56.89 57.18|*chupke 57.18 57.54#|se 57.54 57.68|*sadqa 57.68 58.02|deta 58.02 58.34|hai 58.34 58.5#|ke 58.81 58.88|uske 58.88 59.14|*baayein 59.14 59.56|haath 59.56 59.82#|ko 59.82 59.94|bhi 59.94 60.16|khabar 60.16 60.44#|nahi 60.44 60.6|hoti. 60.6 61.1"),
(62.03,62.8,83.19,"Saatwa: 62.12 62.58"),
(63.4,69.56,85.05,"Woh 63.49 63.52|shakhs 63.52 64.02#|jo 64.49 64.58|*tanhai 64.58 65.12|mein 65.12 65.26#|*Allah 65.26 65.76|ko 65.76 65.88|yaad 65.88 66.12|karta 66.12 66.48|hai 66.48 66.66#|aur 67.09 67.14|uski 67.14 67.42|*aankhon 67.42 67.84|se 67.84 68.04#|*aansu 68.31 68.52|behne 68.52 68.88|lagte 68.88 69.18|hain. 69.18 69.34"),
(70.55,71.44,100,"Sochiye, 70.64 71.22"),
(71.59,75.6,101.5,"kya 71.68 71.82|hum 71.82 72.12|bhi 72.12 72.36|in 72.68 72.8|*saat 72.8 73.12#|*logon 73.12 73.46|mein 73.46 73.6|shamil 73.6 74.02#|hone 74.02 74.26|ki 74.26 74.34|koshish 74.34 74.78#|kar 74.78 74.94|rahe 74.94 75.2|hain? 75.2 75.38"),
(76.72,79.9,106.1,"Aaj 76.81 77|se 77 77.2|apni 77.68 77.86|*zindagi 77.86 78.4#|badalne 78.4 78.82|ka 78.82 78.94#|*faisla 78.94 79.42|karein. 79.42 79.68"),
]
SCENES=[0,16.6,25.6,34.85,43.95,52.15,62.10,72.45,82.65,93.7,99.0,111.0,120.0]
groups=[];cuts=[]
for a,b,d,txt in SEG:
    cuts.append([a,b,d])
    for g in txt.split('#|'):
        ws=[]
        for w in g.strip('#').split('|'):
            n,s,e=w.split(' ');k=n[0]=='*'
            ws.append(dict(w=n.lstrip('*').replace('_',' '),s=round(d+float(s)-a,3),e=round(d+float(e.strip('#'))-a,3),k=k))
        groups.append(ws)
out=[]
for i,g in enumerate(groups):
    s=g[0]['s']-.08; e=g[-1]['e']+.45
    if i+1<len(groups): e=min(e,groups[i+1][0]['s']-.08)
    out.append(dict(s=round(s,3),e=round(e,3),w=g))
json.dump(dict(scenes=SCENES,groups=out,cuts=cuts,dur=120.0,fps=30),open(H+'/timeline.json','w'),ensure_ascii=False,indent=0)
ends=[max(w['e'] for g in out if g['s']<x for w in g['w']) for x in SCENES[1:]]
for x,y in zip(SCENES[1:],ends): assert y<x,(x,y)
print(len(out),'groups;',sum(len(g['w']) for g in out),'words; last words end',ends)
