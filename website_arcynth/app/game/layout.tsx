export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
        <h1>Hello welcome to the game</h1>
      {/* header, sidebar, etc can go here */}
      {children}
    </div>
  );
}
