import { useState, useEffect } from "react";

function Header() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadQuote() {
      try {
        const res = await fetch("https://dummyjson.com/quotes/random");
        if (!res.ok) throw new Error("Could not load a quote");
        const data = await res.json();
        setQuote(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadQuote();
  }, []);

  return (
    <header className="header">
      <h1>Smart Notes</h1>
      {loading && <p className="quote">Loading quote...</p>}
      {error && <p className="quote">{error}</p>}
      {quote && (
        <p className="quote">
          "{quote.quote}" - {quote.author}
        </p>
      )}
    </header>
  );
}

export default Header;
