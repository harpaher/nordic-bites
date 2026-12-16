import { Link } from "react-router";

export function Notfound() {
  return (
    <>
      <h1>404 – Síða fannst ekki</h1>
      <p>Síðan sem þú leitar að er ekki til.</p>
      <Link to="/">Til baka á forsíðu</Link>
    </>
  );
}
