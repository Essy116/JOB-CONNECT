
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Facebook,
  Instagram,
  Linkedin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">

      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <BriefcaseBusiness size={28} />

              <span className="text-xl font-bold">
                JobConnect
              </span>
            </Link>

            <p className="max-w-xs text-sm text-primary-foreground/70">
              Connecting talent with opportunities.
              Find your next career move with JobConnect.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li>
                <Link to="/" className="hover:text-primary-foreground">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/jobs" className="hover:text-primary-foreground">
                  Find Jobs
                </Link>
              </li>

              <li>
                <Link to="/companies" className="hover:text-primary-foreground">
                  Companies
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-primary-foreground">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* For Users */}
          <div>
            <h3 className="mb-4 font-semibold">
              For Users
            </h3>

            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li>
                <Link to="/register" className="hover:text-primary-foreground">
                  Create Account
                </Link>
              </li>

              <li>
                <Link to="/jobs" className="hover:text-primary-foreground">
                  Browse Jobs
                </Link>
              </li>

              <li>
                <Link to="/employer/jobs/create" className="hover:text-primary-foreground">
                  Post a Job
                </Link>
              </li>

              <li>
                <Link to="/login" className="hover:text-primary-foreground">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-4 font-semibold">
              Follow Us
            </h3>

            <div className="flex items-center gap-4">
              <a href="https://facebook.com" aria-label="Facebook">
                <Facebook size={20} />
              </a>

              <a href="https://instagram.com" aria-label="Instagram">
                <Instagram size={20} />
              </a>

              <a href="https://linkedin.com" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-10 border-t border-primary-foreground/20 pt-6 text-center text-sm text-primary-foreground/60">
          © {new Date().getFullYear()} JobConnect. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
