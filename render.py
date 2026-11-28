"""Render the original offline edition at 2x, then use Lanczos downsampling."""
import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent


def render(output, query='', palette=256):
    output = Path(output).resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    final_output=output==ROOT/'entry.png'
    artifacts=ROOT/'.makefun-kit' if final_output else output.parent
    artifacts.mkdir(parents=True,exist_ok=True)
    requests, errors = [], []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={'width': 1024, 'height': 1024}, device_scale_factor=2)
        page.on('request', lambda request: requests.append(request.url) if request.url.startswith(('http:', 'https:')) else None)
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto(ROOT.as_uri() + '/index.html' + query)
        page.wait_for_function('window.renderReady === true')
        page.evaluate('document.fonts.ready')
        measurements = page.evaluate('''() => {
          const blocks = [...document.querySelectorAll('h1,h2,p,.region,.timeline,.topline,.brief,.number,.metadata,.callout,.serial,.footer,.datecheck')];
          // Inline glyph em-boxes can exceed line-height without clipping ink.
          // Detect real horizontal overflow, then actual text intersections below.
          const overflows = blocks.filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>({text:e.innerText,scroll:[e.scrollWidth,e.scrollHeight],client:[e.clientWidth,e.clientHeight]}));
          const text=[];
          const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
          let nodeIndex=0;
          while(walk.nextNode()) {
            nodeIndex++;
            const n=walk.currentNode,p=n.parentElement;
            if(!n.textContent.trim() || ['SCRIPT','STYLE'].includes(p.tagName)) continue;
            const style=getComputedStyle(p);
            if(style.display==='none' || style.visibility==='hidden') continue;
            const r=document.createRange();r.selectNodeContents(n);
            for(const box of r.getClientRects()) if(box.width && box.height) text.push({nodeIndex,text:n.textContent.trim(),x:box.x,y:box.y,w:box.width,h:box.height,size:parseFloat(style.fontSize)});
          }
          const collisions=[];
          for(let i=0;i<text.length;i++)for(let j=i+1;j<text.length;j++) {
            const a=text[i],b=text[j];
            // Consecutive line boxes from the same text node share font em-box
            // leading; they are one flow, not two colliding text elements.
            if(a.nodeIndex===b.nodeIndex)continue;
            const w=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),h=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
            if(w>2 && h>3) collisions.push({a:a.text,b:b.text,overlap:[w,h]});
          }
          return {overflows,collisions,text,storyCount:EDITION.stories.length,regions:EDITION.regions.map(([region])=>({region,count:EDITION.stories.filter(s=>s.region===region).length})),fields:[...new Set(EDITION.stories.map(s=>s.field))],illustrations:document.querySelectorAll('.scene').length,canvas:document.querySelector('.edition').getBoundingClientRect().toJSON(),contentBottom:document.querySelector('.footer').getBoundingClientRect().bottom};
        }''')
        raw = artifacts/(('final' if final_output else output.stem) + '-2x.png')
        page.screenshot(path=str(raw), animations='disabled')
        browser.close()
    image = Image.open(raw).convert('RGB').resize((1024, 1024), Image.Resampling.LANCZOS)
    rms=[0,0,0]
    if palette:
        quantized=image.quantize(colors=palette,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE)
        rms=ImageStat.Stat(ImageChops.difference(image,quantized.convert('RGB'))).rms
        image=quantized
    image.save(output, optimize=True, compress_level=9)
    image.convert('RGB').resize((300,300), Image.Resampling.LANCZOS).save(artifacts/(('final' if final_output else output.stem)+'-300.png'))
    report = {**measurements, 'networkRequests': requests, 'pageErrors': errors,
              'bytes': output.stat().st_size, 'sha256': hashlib.sha256(output.read_bytes()).hexdigest(), 'query':query,
              'paletteColors':palette, 'quantizationRmsRgb':rms}
    report_path=artifacts/'final-layout.json' if final_output else output.with_suffix('.json')
    report_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf-8')
    print(json.dumps({k:v for k,v in report.items() if k!='text'}, ensure_ascii=False))
    return report


if __name__ == '__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--out', default=str(ROOT/'entry.png'))
    parser.add_argument('--query', default='')
    parser.add_argument('--palette',type=int,default=256,help='Use 0 for RGB, otherwise a deterministic indexed palette.')
    args=parser.parse_args()
    render(args.out,args.query,args.palette)
