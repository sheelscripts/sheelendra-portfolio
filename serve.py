"""Preview the portfolio with clean URLs on localhost."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlsplit

pages = {"/experience", "/projects", "/about"}


class PortfolioHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        if urlsplit(self.path).path == "/assets/documents/sheelendra_cv.pdf":
            self.send_header("Content-Disposition", 'inline; filename="sheelendra_cv.pdf"')
        super().end_headers()

    def send_head(self):
        url = urlsplit(self.path)
        path = url.path
        if path == "/cv":
            self.path = "/assets/documents/sheelendra_cv.pdf"
            return super().send_head()

        clean = path.removesuffix(".html").rstrip("/")
        if path == "/index.html":
            clean = "/"
        elif clean not in pages:
            return super().send_head()

        if clean != path:
            self.send_response(308)
            self.send_header("Location", clean + ("?" + url.query if url.query else ""))
            self.end_headers()
            return None

        self.path = clean + ".html"
        return super().send_head()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8180), PortfolioHandler) as server:
        server.serve_forever()
