export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        Built with React, Express, and probably too much coffee — © {new Date().getFullYear()} Ari Kapoor
      </div>
    </footer>
  );
}