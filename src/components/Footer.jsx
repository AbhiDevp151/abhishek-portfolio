function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-text">
          © {new Date().getFullYear()} Abhishek Tomar. All rights reserved.
        </p>

        <div className="footer-links">
          <a
            href="https://github.com/AbhiDevp151"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/abhishek-singh-tomar-817548349/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a href="mailto:abhishektomar1506@gmail.com">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;