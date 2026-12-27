"""Prepare licensed footage for the interactive scenes. No footage is streamed by the app."""
from pathlib import Path
import hashlib, json, subprocess as sp, concurrent.futures, os

BASE = Path(__file__).resolve().parents[1]
CACHE = Path(os.environ.get("LASTSEEN_CACHE", BASE/".cache")).resolve()
OUT = BASE/"app/src/main/assets/film"
manifest = json.loads((BASE/"footage.json").read_text())
for folder in [CACHE, OUT]: folder.mkdir(parents=True, exist_ok=True)

def digest(file):
    h = hashlib.sha256()
    with open(file,'rb') as fd:
        for chunk in iter(lambda:fd.read(1<<20),b''): h.update(chunk)
    return h.hexdigest()
def inspect(path):
    return json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height,duration,codec_name','-of','json',str(path)]))['streams']
def source(i):
    shot = manifest[i]
    file = CACHE/(shot['id']+'.mp4')
    if not file.exists() or digest(file) != shot['sha256']:
        temp=file.with_suffix('.part')
        sp.run(["curl","--proto","=https","--fail","--silent","--show-error","--retry","4","--max-time","300",shot["src"],"-o",str(temp)],check=True)
        if digest(temp) != shot["sha256"]: raise ValueError("Source changed for "+shot['link'])
        temp.replace(file)
    stream=next(s for s in inspect(file) if s["codec_type"]=="video")
    if (stream["width"], stream["height"]) != (3840,2160): raise ValueError("Original is not UHD")
    return file

def encode(i, file):
    shot=manifest[i]
    for name,size,rate,crf in [('u',3840,6200,22),('s',1280,940,23)]:
        dest=OUT/(str(i)+name+'.mp4')
        if not dest.exists():
            tmp=dest.with_suffix(".tmp.mp4")
            filters="fps=24,scale="+str(size)+":-2:flags=lanczos,setsar=1,format=yuv420p"
            sp.run(['ffmpeg','-v','error','-y','-threads','3','-ss',str(shot['offset']),'-i',str(file),'-map','0:v:0','-an','-sn','-dn',
                '-t',str(shot['seconds']),'-vf',filters,'-c:v','libx264','-threads','6','-profile:v','high',
                '-level:v','5.1' if size==3840 else '3.1','-crf',str(crf),'-maxrate',str(rate)+'k','-bufsize',str(rate*2)+'k',
                '-preset','veryfast','-g','24','-keyint_min','12','-movflags','+faststart','-map_metadata','-1',str(tmp)],check=True)
            tmp.replace(dest)
        streams=inspect(dest)
        assert len(streams)==1 and streams[0]['codec_name']=='h264'
        s=streams[0]
        assert (s['width'],s['height'])==(size,size*9//16) and abs(float(s['duration'])-shot['seconds'])<0.1, (dest,s)
    sp.run(['ffmpeg','-v','error','-y','-ss','0.4','-i',str(OUT/(str(i)+'s.mp4')),'-frames:v','1',
            '-vf','scale=960:-2','-quality','84',str(OUT/(str(i)+'.webp'))],check=True)
    # Nine evenly spaced frames per film for synchronisation, order and crop puzzles.
    strip=OUT/(str(i)+'-frames.webp')
    if not strip.exists():
        sp.run(['ffmpeg','-v','error','-y','-threads','2','-i',str(OUT/(str(i)+'s.mp4')),
                '-vf','fps=9/'+str(shot['seconds'])+',scale=416:234,tile=3x3',
                '-frames:v','1','-quality','84',str(strip)],check=True)
    frame=inspect(strip)[0]
    assert (frame['width'],frame['height'])==(1248,702)
    print(i,shot['title'],flush=True)

if __name__=='__main__':
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        downloads=[pool.submit(source,i) for i in range(len(manifest))]
        for i,job in enumerate(downloads): encode(i,job.result())
    data=[dict(title=s['title'],by=s['author'],id=s['id'],duration=s['seconds']) for s in manifest]
    (OUT/'credits.js').write_text('window.film='+json.dumps(data,ensure_ascii=False)+';\n')
    print("Verified",len(manifest),"UHD and HD pairs.")
