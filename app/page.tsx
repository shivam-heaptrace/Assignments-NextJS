import "../styles/globals.css";

export default function Home() {
  function handleClick() {}
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Hello World</title>
      </head>
      <body>
        <nav>
          <ul>
            <a href="#">
              <li>Home</li>
            </a>
            <a href="./about">
              <li>About</li>
            </a>
          </ul>
        </nav>
        <h1>Home page</h1>
      </body>
    </html>
  );
}
