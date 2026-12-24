import http.server,os,urllib.parse,sys,mimetypes
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),"site")
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(self,p):
        u=urllib.parse.urlparse(p);path=urllib.parse.unquote(u.path)
        if path=="/_next/image":
            path=urllib.parse.parse_qs(u.query)["url"][0]
        f=os.path.join(R,path.lstrip("/"))
        if os.path.isdir(f):f=os.path.join(f,"index.html")
        if not os.path.exists(f) and os.path.exists(os.path.join(R,path.strip("/"),"index.html")):f=os.path.join(R,path.strip("/"),"index.html")
        if not os.path.exists(f):f=os.path.join(R,"index.html") if "." not in path.split("/")[-1] else f
        return f
    def log_message(self,*a):pass
http.server.ThreadingHTTPServer(("",int(sys.argv[1])),H).serve_forever()
