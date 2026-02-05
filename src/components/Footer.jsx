export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4">
      <div className="container text-center">
        <small>
          © {new Date().getFullYear()} Portal Olahraga. All rights reserved.
        </small>
      </div>
    </footer>
  );
}
