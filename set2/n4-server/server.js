// Name:     Pacopac, Ace M.
// Section:  IV-BSIT A
// Activity: N4 - Basic HTTP Server
// Date:     2026-12-05

const http = require('http');

const PORT = 8000;

// Wraps page content in a simple HTML layout with links to every page
function page(title, body) {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>${title}</title></head>
<body style="font-family: Arial, sans-serif; max-width: 640px; margin: 40px auto;">
  <nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>
  ${body}
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page('Home', `
      <h1>Welcome!</h1>
      <p>Name: <strong>Pacopac, Ace M.</strong></p>
      <p>Section: <strong>IV-BSIT A</strong></p>`));
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page('About', `
      <h1>About Me</h1>
      <p>I am an adventurous person who loves to ride motorbikes, explore new places, and try new things.</p>
      <p>I enjoy also meeting new people and disassembling good conditioned electronics.</p>`));
  } else if (req.url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page('Contact', `
      <h1>Contact</h1>
      <p>Email: ace.ace.ace@gmail.com</p>
      <p>GitHub: github.com/Kupalaran</p>`));
  } else {
    // Any other URL: 404 status code
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page('404', `
      <h1>404</h1>
      <p>Page not found</p>`));
  }
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});