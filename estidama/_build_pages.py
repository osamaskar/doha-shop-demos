"""Rebuilds the inner pages from index.html. Edit index.html, then run: python _build_pages.py"""
import re, pathlib
here=pathlib.Path(__file__).parent
s=(here/'index.html').read_text(encoding='utf-8')
main=s.index('<main'); end=s.index('</main>')
top,foot=s[:main],s[end+7:]
sec=lambda i:re.search(r'<section[^>]*id="%s".*?</section>'%i,s,re.S).group(0)
overlay=lambda i:re.search(r'<div class="%s" id.*?\n</div>\n'%i,s,re.S).group(0)
txt=lambda k:re.search(r'data-t="%s"[^>]*>(.*?)</'%k,s,re.S).group(1)
menu={m[0]:(m[1],m[2]) for m in re.findall(r'<a href="(\w+)\.html"><b data-t="(\w+)">.*?<small data-t="(\w+)">',s)}
ARROW='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>'
INF='<svg class="inf" viewBox="0 0 640 340" aria-hidden="true"><path d="M320 170 C400 40 600 40 600 170 C600 300 400 300 320 170 C240 40 40 40 40 170 C40 300 240 300 320 170Z"/></svg>'
# page: (headline key, intro key, overlays, related pages)
P={'programs':('pH','pP',[],['trainers','services','contact']),
'trainers':('trH','trP',['reader'],['programs','services','news']),
'services':('sH','sP',[],['programs','trainers','contact']),
'news':('nwH','mNewsS',['reader'],['gallery','trainers','programs']),
'gallery':('glH','glP',['lb'],['news','story','programs']),
'impact':('iH','iP',[],['programs','services','story']),
'story':('stH','stP',[],['trainers','gallery','contact']),
'contact':('cH','cP',[],['programs','services','story'])}
for p,(h,d,ov,rel) in P.items():
    t=menu[p][0]
    body=sec(p)
    body=re.sub(r'\s*<div class="news-head">.*?\n    </div>','',body,flags=re.S)
    body=re.sub(r'\s*<div class="sec-head[^>]*>(?:(?!</div>).)*<h2.*?</div>','',body,count=1,flags=re.S)
    body=re.sub(r'(<section[^>]*?) style="[^"]*"',r'\1',body,count=1)
    body=body.replace('href="#services"','href="services.html#trainer"')
    assert '<h2' not in body and 'href="#' not in body,p
    head=re.sub(r'<title>.*?</title>','<title>%s | مركز استدامة للتدريب</title>'%txt(t),top)
    head=re.sub(r'(<meta name="description" content=")[^"]*',lambda m:m[1]+txt(d),head)
    head=head.replace(' class="on" aria-current="page"','').replace('href="#top"','href="./"')
    head=head.replace('<body>','<body data-page="%s" data-title="%s">'%(p,t))
    head=head.replace('<a href="%s.html" data-t'%p,'<a href="%s.html" aria-current="page" data-t'%p)
    head=head.replace('<a href="%s.html"><b'%p,'<a href="%s.html" class="on" aria-current="page"><b'%p)
    links=''.join('<a href="%s.html"><span><b data-t="%s">%s</b><small data-t="%s">%s</small></span>%s</a>'%(r,menu[r][0],txt(menu[r][0]),menu[r][1],txt(menu[r][1]),ARROW) for r in rel)
    o=''.join(overlay(x) for x in ov)
    if p=='trainers': o=o.replace('data-t="back">رجوع إلى الأخبار','data-t="backP">رجوع')
    (here/(p+'.html')).write_text(head+'''<main class="inner">
<div class="ph-top">%s<div class="wrap">
  <nav class="crumb" aria-label="Breadcrumb"><a href="./" data-t="crumb">الرئيسية</a><span aria-hidden="true">/</span><span data-t="%s">%s</span></nav>
  <h1 data-t="%s">%s</h1>
  <p data-t="%s">%s</p>
</div></div>
%s
<section class="next"><div class="wrap"><h2 data-t="more">تابع التصفّح</h2><div class="next-l">%s</div></div></section>
%s</main>'''%(INF,t,txt(t),h,txt(h),d,txt(d),body,links,o)+foot,encoding='utf-8')
print('built',len(P))
