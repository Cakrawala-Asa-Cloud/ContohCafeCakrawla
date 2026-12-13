import { Component } from "react";
import { site } from "@/config/site";

/** Menangkap error render agar halaman tidak blank total. */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Kopi Cakrawala render error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <p className="eyebrow">Terjadi kesalahan</p>
          <h1>Halaman gagal dimuat.</h1>
          <p>
            Silakan muat ulang, atau hubungi {site.name} lewat{" "}
            <a href={`https://wa.me/${site.contact.whatsapp}`}>WhatsApp</a>.
          </p>
          <button type="button" onClick={() => window.location.reload()}>
            Muat ulang
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
