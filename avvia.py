import http.server, socket, socketserver, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
H = http.server.SimpleHTTPRequestHandler
H.extensions_map['.appcache'] = 'text/cache-manifest'
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.connect(('10.255.255.255', 1))
print('Apri sull\'iPad: http://%s:8000' % s.getsockname()[0])
socketserver.TCPServer(('', 8000), H).serve_forever()
