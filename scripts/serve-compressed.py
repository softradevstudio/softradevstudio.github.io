"""Local benchmark only: identical static files with negotiated gzip."""
import gzip
import io
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
class Handler(SimpleHTTPRequestHandler):
    def send_head(self):
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            if not self.path.endswith('/'):
                return super().send_head()
            path = os.path.join(path, 'index.html')
        mime = self.guess_type(path)
        if os.path.isfile(path) and 'gzip' in self.headers.get('Accept-Encoding','') and (mime.startswith('text/') or mime in ('application/javascript','application/json','application/xml','image/svg+xml')):
            with open(path,'rb') as source:
                data = gzip.compress(source.read(), compresslevel=6, mtime=0)
            self.send_response(200)
            self.send_header('Content-Type',mime)
            self.send_header('Content-Encoding','gzip')
            self.send_header('Vary','Accept-Encoding')
            self.send_header('Content-Length',str(len(data)))
            self.end_headers()
            return io.BytesIO(data)
        return super().send_head()
ThreadingHTTPServer(('127.0.0.1',int(sys.argv[1])),partial(Handler,directory=sys.argv[2])).serve_forever()
