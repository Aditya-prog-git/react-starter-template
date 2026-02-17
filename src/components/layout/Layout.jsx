export default function Layout({ children }) {
  return (
    <div style={{ padding: 20 }}>
      <header>Header</header>
      <main>{children}</main>
    </div>
  );
}
