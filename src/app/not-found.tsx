import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container doc">
      <h1>No está aquí.</h1>
      <p className="lead">La página que buscas no existe o cambió de lugar.</p>
      <div className="hero__actions">
        <Link href="/products" className="btn btn--primary">Ver el catálogo</Link>
        <Link href="/" className="btn">Volver al inicio</Link>
      </div>
    </div>
  );
}
