// Временная заглушка — напишем полноценный Footer на следующем шаге
function Footer() {
  return (
    <footer style={{ padding: '24px 0', background: 'var(--color-primary)', color: '#fff' }}>
      <div className="container">© {new Date().getFullYear()} Инженерный колледж · Маркетинг</div>
    </footer>
  );
}

export default Footer;
