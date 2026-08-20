
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LOGO */}
        <div className="footer-logo">
          NETFLIX
        </div>

        {/* LINKS */}
        <div className="footer-links">

          <div className="footer-column">
            <h4>Navigation</h4>

            <a href="/">Home</a>
            <a href="/tv-shows">TV Shows</a>
            <a href="/movies">Movies</a>
            <a href="/my-list">My List</a>
          </div>


          <div className="footer-column">
            <h4>Account</h4>

            <a href="/login">Login</a>
            <a href="/register">Register</a>
            <a href="#">Profile</a>
            <a href="#">Settings</a>
          </div>


          <div className="footer-column">
            <h4>Help</h4>

            <a href="#">FAQ</a>
            <a href="#">Help Center</a>
            <a href="#">Contact Us</a>
            <a href="#">Privacy</a>
          </div>


          <div className="footer-column">
            <h4>Follow Us</h4>

            <a href="#">Facebook</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
            <a href="#">Twitter</a>
          </div>

        </div>


        {/* BOTTOM */}
        <div className="footer-bottom">

          <p>
            © 2026 Netflix Clone. All rights reserved.
          </p>

          <p>
            This is a Netflix clone project created for learning.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;

