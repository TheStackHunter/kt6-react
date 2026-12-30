import "./footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer_top">
        <div className="footer_brand">
          <img src="/images/foodieland.png" alt="Foodieland" />
          <p>Lorem ipsum dolor sit amet, consectetuipisicing elit,</p>
        </div>

        <nav className="footer_nav">
          <a href="#">Recipes</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
          <a href="#">About us</a>
        </nav>
      </div>

      <div className="footer_line"></div>

      <div className="footer_bottom">
        <p className="footer_copy">
          © 2020 Flowbase. Powered by <span>Webflow</span>
        </p>

        <div className="footer_socials">
          <img src="/images/facebook.png" alt="facebook" />
          <img src="/images/twitter.png" alt="twitter" />
          <img src="/images/instagram.png" alt="instagram" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;