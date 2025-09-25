// Home.jsx
// Home.jsx — Ethereal Boutique Edition (English vibe)
import React from "react";

import logo from "./images/logo.png";
import whiteCake from "./images/whiteCake.JPG";
import bigWhiteCake from "./images/bigWhiteCake.JPG";
import cookiesAndCream from "./images/cookiesAndCream.JPG";
import blueberryCupcake from "./images/blueberryCupcake.JPG";
import redVelvetCupcake from "./images/redVelvetCupcake.JPG";
import confettiCookie from "./images/confettiCookie.JPG";
import vanillaCupcake from "./images/vanillaCupcake.JPG";
import ChocolateChipCupcake from "./images/ChocolateChipCupcake.JPG";

import "./design.css";

export default function Home() {
  return (
    <div>
      {/* Header / Nav */}
      <header className="site-header" role="banner">
        <div className="container nav">
          <a className="brand" href="#top" aria-label="DouxAmour Sweets Home">
            <img
              className="brand__logo"
              src={logo}
              alt="DouxAmour Sweets logo"
              width={44}
              height={44}
              decoding="async"
            />
            <span className="brand__name">DouxAmour Sweets</span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            <a href="#menu">Menu</a>
            <a href="#about">About</a>
            <a href="#order" className="btn btn--primary">
              Order Now
            </a>
          </nav>
        </div>

        {/* Hero */}
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero__text">
            <h1 id="hero-title">Your Sweetest Moments, Beautifully Baked</h1>
            <p>
              Hand-finished confections with soft silhouettes and satin sheen —
              crafted to feel effortless, taste unforgettable, and elevate your
              celebration.
            </p>
            <div className="hero__actions">
              <a href="#menu" className="btn btn--primary">
                Explore Menu
              </a>
              <a href="#about" className="btn btn--ghost">
                Our Story
              </a>
            </div>
          </div>

          <div className="hero__image">
            <img
              src={whiteCake}
              alt="Elegant white cake with floral detailing"
              loading="eager"
              decoding="async"
            />
          </div>
        </section>
      </header>

      <main id="main">
        {/* Highlights */}
        <section
          className="container highlights"
          aria-labelledby="highlights-heading"
        >
          <h2 id="highlights-heading" className="sr-only">
            Signature Highlights
          </h2>

          <article className="card">
            <h3>Sculpted Simplicity</h3>
            <p>
              Clean lines, soft textures, and a whisper of detail — designs that
              look effortless and feel refined.
            </p>
          </article>

          <article className="card">
            <h3>Thoughtful Ingredients</h3>
            <p>
              Fine chocolate, real butter, and seasonal fruit — a quiet balance
              of depth and brightness in every bite.
            </p>
          </article>

          <article className="card">
            <h3>Made for Moments</h3>
            <p>
              From intimate dinners to wedding days, each piece is created to
              photograph beautifully and taste even better.
            </p>
          </article>
        </section>

        {/* Menu / Gallery */}
        <section
          id="menu"
          className="container gallery"
          aria-labelledby="menu-heading"
        >
          <header className="section-head">
            <h2 id="menu-heading">Customer Favorites</h2>
            <p>Airy, luminous, and finished with a couture touch.</p>
          </header>

          <div className="grid">
            <figure className="tile">
              <img
                src={whiteCake}
                alt="White floral cake"
                loading="lazy"
                decoding="async"
              />
              <figcaption>White Floral Cake</figcaption>
            </figure>

            <figure className="tile">
              <img
                src={bigWhiteCake}
                alt="Tiered wedding cake"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Tiered Wedding Cake</figcaption>
            </figure>

            <figure className="tile">
              <img
                src={cookiesAndCream}
                alt="Cookies & cream cake"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Cookies &amp; Cream</figcaption>
            </figure>

            <figure className="tile">
              <img
                src={blueberryCupcake}
                alt="Blueberry cupcake"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Blueberry Cupcake</figcaption>
            </figure>

            <figure className="tile">
              <img
                src={redVelvetCupcake}
                alt="Red velvet cupcake"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Red Velvet Cupcake</figcaption>
            </figure>

            <figure className="tile">
              <img
                src={confettiCookie}
                alt="Confetti cookie"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Confetti Cookie</figcaption>
            </figure>

            <figure className="tile">
              <img
                src={vanillaCupcake}
                alt="Vanilla cupcake"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Vanilla Cupcake</figcaption>
            </figure>

            <figure className="tile">
              <img
                src={ChocolateChipCupcake}
                alt="Chocolate chip cupcake"
                loading="lazy"
                decoding="async"
              />
              <figcaption>Chocolate Chip Cupcake</figcaption>
            </figure>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="container about"
          aria-labelledby="about-heading"
        >
          <div className="about__image">
            <img
              src={bigWhiteCake}
              alt="Close-up of a silk-smooth tiered cake"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="about__text">
            <h2 id="about-heading">Crafted With Quiet Confidence</h2>
            <p>
              Our studio blends classic technique with modern restraint. We
              design with intention, bake in small batches, and finish by hand —
              so each piece feels personal, polished, and remarkably light.
            </p>
            <ul>
              <li>Custom designs for any occasion</li>
              <li>Diet-friendly options on request (GF/DF)</li>
              <li>Local pickup &amp; delivery</li>
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section id="order" className="cta" aria-labelledby="cta-heading">
          <div className="container cta__inner">
            <h2 id="cta-heading">Let’s Bake Something Beautiful</h2>
            <p>
              Tell us your palette, mood, and moment — we’ll handle the magic.
            </p>
            <a href="#contact" className="btn btn--inverse">
              Start Your Order
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer__grid">
          <div>
            <h4>DouxAmour Sweets</h4>
            <p>Bright bakes. Elegant finish. Pure joy.</p>
          </div>
          <div>
            <h4>Contact</h4>
            <p>Email: hello@douxamour.example</p>
            <p>Phone: (555) 123-4567</p>
          </div>
          <div>
            <h4>Hours</h4>
            <p>Mon–Sat: 9am–6pm</p>
            <p>Sun: Closed</p>
          </div>
        </div>
        <div className="container footer__copy">
          <small>
            © <span id="year">{new Date().getFullYear()}</span> DouxAmour
            Sweets. All rights reserved.
          </small>
        </div>
      </footer>
    </div>
  );
}
