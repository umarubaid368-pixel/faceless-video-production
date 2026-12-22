"""Maps the narration (word times measured from the recording) onto the 2-minute edit and builds caption groups."""
import json,os
H=os.path.dirname(os.path.abspath(__file__))
# (roman word, start, end) measured in assets/audio/narration.mp3 ; '*' = red keyword
SEG=[ # src_in, src_out, dest, words
(0,2.50,2.2,"Kya 0 .24|aap .24 .6|ne .6 .9|kabhi .9 1.46|socha 1.46 1.94|hai? 1.94 2.36"),
(3.18,13.25,5.4,"*Qayamat 3.28 3.62|ke 3.62 3.74|us 3.74 4|din, 4 4.5#|jab 4.95 5.16|*Allah 5.16 5.54|ke 5.54 5.7|siwaye 5.7 6.14|koi 6.14 6.58#|*saya 6.58 6.88|nahi 6.88 7.04|hoga, 7.04 7.6#|toh 8.05 8.12|woh 8.12 8.22|saat 8.22 8.64|*khush_naseeb 8.64 9.3|log 9.3 9.54#|kaun 9.54 9.9|honge 9.9 10.4#|jinhein 10.6 10.84|*Allah 10.84 11.24|apna 11.24 11.6#|*saya 11.6 12.02|ata 12.02 12.22|farmayega? 12.22 12.95"),
(14.58,19.98,17.4,"Rasool 14.68 14.88|Allah 14.88 15.24|ﷺ 15.24 16.74|ne 16.74 17.02|humein 17.02 17.44#|*saat 17.44 17.94|aise 17.94 18.32|logon 18.32 18.62|ke 18.62 18.74|baare 18.74 18.98#|mein 18.98 19.08|bataya 19.08 19.46|hai. 19.46 19.8"),
(20.65,21.45,26.15,"Pehla: 20.74 21.15"),
(21.93,26.5,28.0,"*Insaf 22.02 22.38|karne 22.38 22.8|wala 22.8 23.08|hukmaran, 23.08 23.8#|jo 24.18 24.3|har 24.3 24.62|haal 24.62 24.9|mein 24.9 25.08|*insaf 25.08 25.6#|karta 25.6 25.98|hai. 25.98 26.25"),
(27.04,27.9,35.40,"Doosra: 27.13 27.65"),
(28.24,32.7,37.25,"Woh 28.33 28.45|naujawan 28.45 29.15#|jo 29.43 29.54|apni 29.54 29.78|*jawani 29.78 30.38#|*Allah 30.38 30.82|ki 30.82 31|*ibadat 31 31.52#|mein 31.52 31.62|guzarta 31.62 32.12|hai. 32.12 32.4"),
(33.21,34.0,44.50,"Teesra: 33.3 33.76"),
(34.36,37.95,46.35,"Woh 34.45 34.6|shakhs 34.6 35.1#|jiska 35.35 35.6|*dil 35.6 35.96|*masjidon 35.96 36.56#|se 36.56 36.72|juda 36.72 37.04|rehta 37.04 37.34|hai. 37.34 37.62"),
(38.41,39.2,52.70,"Chautha: 38.5 38.95"),
(39.52,44.85,54.55,"Do 39.61 39.76|aise 39.76 40.06|log 40.06 40.55#|jo 40.81 40.94|sirf 40.94 41.28|*Allah 41.28 41.64#|ki 41.64 41.82|*raza 41.82 42.14|ke 42.14 42.28|liye 42.28 42.58#|ek 42.58 42.94|doosre 42.94 43.3|se 43.3 43.46#|*mohabbat 43.46 43.94|karte 43.94 44.3|hain. 44.3 44.56"),
(45.35,46.2,62.65,"Paanchwa: 45.44 45.92"),
(46.49,52.2,64.50,"Woh 46.58 46.7|shakhs 46.7 47.25#|jise 47.45 47.68|*gunah 47.68 47.98|ki 47.98 48.1|*dawat 48.1 48.48|mile, 48.48 48.9#|magar 49.22 49.34|woh 49.34 49.52|kahe: 49.52 49.94#|Main 50.6 50.72|*Allah 50.72 51.12|se 51.12 51.3|*darta 51.3 51.68|hoon. 51.68 51.93"),
(52.78,53.55,73.00,"Chhata: 52.87 53.28"),
(53.78,59.35,74.85,"Woh 53.87 54.29|jo 54.54 54.68|itni 54.68 55.1|*chupke 55.1 55.48#|se 55.48 55.6|*sadqa 55.6 55.98|deta 55.98 56.28|hai 56.28 56.6#|ke 56.85 56.92|uske 56.92 57.18|*baayein 57.18 57.56|haath 57.56 57.84#|ko 57.84 57.94|bhi 57.94 58.16|khabar 58.16 58.4#|nahi 58.4 58.56|hoti. 58.56 59.08"),
(59.86,60.85,83.20,"Saatwa: 59.94 60.54"),
(61.15,67.6,85.05,"Woh 61.24 61.35|shakhs 61.35 62#|jo 62.24 62.38|*tanhai 62.38 62.86|mein 62.86 62.98#|*Allah 62.98 63.38|ko 63.38 63.52|yaad 63.52 63.78|karta 63.78 64.16|hai 64.16 64.45#|aur 65.03 65.08|uski 65.08 65.38|*aankhon 65.38 65.74|se 65.74 65.92#|*aansu 65.92 66.36|behne 66.36 66.66|lagte 66.66 67.02|hain. 67.02 67.28"),
(68.17,69.2,100.0,"Sochiye, 68.26 68.97"),
(69.52,73.4,101.5,"kya 69.61 69.74|hum 69.74 69.96|bhi 69.96 70.2|in 70.2 70.42|*saat 70.42 70.8#|*logon 70.8 71.14|mein 71.14 71.24|shamil 71.24 71.6#|hone 71.6 71.88|ki 71.88 71.98|koshish 71.98 72.4#|kar 72.4 72.54|rahe 72.54 72.78|hain? 72.78 73.05"),
(74.35,77.76,106.1,"Aaj 74.44 74.62|se 74.62 75.06|apni 75.35 75.54|*zindagi 75.54 76.08#|badalne 76.08 76.5|ka 76.5 76.64#|*faisla 76.64 77.12|karein. 77.12 77.5"),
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
