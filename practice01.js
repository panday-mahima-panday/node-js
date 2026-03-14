const e = require("express");
const http = require("http");
const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.header);
  if (req.url === "/Home") {
    res.write("<h1> Welcome to Home page</h>");
    res.end();
  } else if (res.url === "/WOmen") {
    res.write("<h1> Welcome to Women's  page</h>");
    res.end();
  } else if (res.url === "/Men") {
    res.write("<h1> Welcome to Men's  page</h>");
    res.end();
  } else if (res.url === "/Kids") {
    res.write("<h1> Welcome to Kids's  page</h>");
    res.end();
  } else if (res.url === "/Cart") {
    res.write("<h1> Welcome to Cart's  page</h>");
    res.end();
  }

  res.write(`
    <html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Myntra</title>
</head>
<body>
  <header>  
    <nav>
    <ul>
      <li><a href="/Home">Home</a></li>
      <li><a href="/Women">Women</a></li>
      <li><a href="/Men">Men</a></li>
     <li><a href="/Kids">Kids</a></li>
     <li><a href="/Cart">Cart</a></li>
    </ul>
      </nav>
  </header>
</body>
</html>
    
  
    `);
  return res.end();
});
const port = 3001;
server.listen(port, () => {
  console.log(`server start to listen at http://localhost ${port}`);
});
