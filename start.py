#!/usr/bin/env python3
"""
Anwar's Xyrox City v25.1 — Zero-Cache Launcher for Termux & Desktop
- Automatically caches Three.js locally (shared/three.min.js) so it loads instantly & works OFFLINE!
- Disables browser HTTP caching so Chrome NEVER gets stuck on old versions!
- Automatically picks port 8085 (or next free port) to avoid conflicts with old 8080 servers!
"""
import os
import sys
import socket
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT_DIR)

THREE_PATH = os.path.join(ROOT_DIR, "shared", "three.min.js")
THREE_URLS = [
    "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",
    "https://unpkg.com/three@0.128.0/build/three.min.js",
]

def ensure_local_three():
    if os.path.exists(THREE_PATH) and os.path.getsize(THREE_PATH) > 300000:
        print("[OK] Local Three.js ready (shared/three.min.js) — instant offline load enabled!")
        return
    print("[*] Downloading Three.js once into shared/three.min.js for fast offline loading...")
    os.makedirs(os.path.dirname(THREE_PATH), exist_ok=True)
    for url in THREE_URLS:
        try:
            print(f"    Trying {url} ...")
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=18) as resp:
                data = resp.read()
                if len(data) > 300000:
                    with open(THREE_PATH, "wb") as f:
                        f.write(data)
                    print(f"[OK] Saved shared/three.min.js ({len(data):,} bytes)!")
                    return
        except Exception as e:
            print(f"    Skipped ({e})")
    print("[!] Could not pre-download Three.js right now; browser will load from CDN fallback automatically.")

class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, fmt, *args):
        # Keep Termux console clean
        pass

def find_free_port(preferred=8085):
    for port in range(preferred, preferred + 20):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    return 8099

if __name__ == "__main__":
    ensure_local_three()
    port = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else find_free_port(8085)
    server = ThreadingHTTPServer(("0.0.0.0", port), NoCacheHandler)
    print("\n============================================================")
    print(f"  ANWAR'S XYROX CITY v25.1 SERVER RUNNING ON PORT {port}")
    print("============================================================")
    print(f"  Anwar VIP : http://localhost:{port}/anwar.html")
    print(f"  Public    : http://localhost:{port}/index.html")
    print(f"  Admin     : http://localhost:{port}/admin.html")
    print("============================================================\n")
    print("Open one of the URLs above in Chrome. Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
