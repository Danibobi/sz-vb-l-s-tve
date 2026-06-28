import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class ReviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory="dist", **kwargs)

    def do_POST(self):
        if self.path not in ("/api/partner-form", "/api/consent"):
            self.send_error(404)
            return

        length = int(self.headers.get("Content-Length", "0"))
        payload = self.rfile.read(length).decode("utf-8")
        if self.path == "/api/partner-form":
            print("Preview partner enquiry:", payload)

        response = json.dumps({"ok": True}).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(response)))
        self.end_headers()
        self.wfile.write(response)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", 5173), ReviewHandler)
    print("Review server: http://localhost:5173/")
    server.serve_forever()
