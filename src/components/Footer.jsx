export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} Ian Carl Sarmiento</p>
        <p>
          <a href="mailto:sarmiento.iancarl20@gmail.com">
            sarmiento.iancarl20@gmail.com
          </a>
          <span className="footer__sep">•</span>
          Philippines
        </p>
      </div>
    </footer>
  )
}