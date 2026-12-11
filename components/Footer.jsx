import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaVimeoV, FaPinterestP } from "react-icons/fa";
import { SlLocationPin } from "react-icons/sl";
import Container from "./Container";
import footerBrandLogos from "../images/footer_brand_logos.png";

const socialClass =
  "flex size-11 items-center justify-center rounded-full bg-[#FBFBFD] text-xs text-[#6A7695] transition-colors hover:bg-brand hover:text-[#FBFBFD]";
const linkClass = "transition-colors hover:text-brand";
const footerImage = "/public/footer.png";

function FooterBrandLogos() {
  return (
    <div className={`flex justify-center bg-[#f0f2f5] py-8`}>
      <Image src={footerBrandLogos} alt="brand logos" />
    </div>
  );
}

export default function Footer() {
  return (
    <>
      <footer
        className="bg-footer bg-size-[100%_auto] bg-top bg-no-repeat text-white"
        style={{ backgroundImage: "url(/footer.png)" }}
      >
        <FooterBrandLogos />
        <Container className="grid grid-cols-[420px_226px_207px_1fr] pt-30.5 pb-29">
          <div>
            <h2 className="font-heading text-[22px] font-bold">About Us.</h2>
            <p className="mt-7 w-77 leading-[1.8]">
              Corporate clients and leisure travelers has been relying on
              Groundlink for dependable, safe, and professional chauffeured car
              service in major cities across World. Indeed it has been more than
              one decade and five years that Groundlink
            </p>
            <div className="mt-7 flex gap-2.5">
              <a
                href="https://facebook.com/"
                target="_blank"
                aria-label="Facebook"
                className={socialClass}
              >
                <FaFacebookF />
              </a>
              <a
                href="https://x.com/"
                target="_blank"
                aria-label="Twitter"
                className={socialClass}
              >
                <FaTwitter />
              </a>
              <a
                href="https://vimeo.com/"
                target="_blank"
                aria-label="Vimeo"
                className={socialClass}
              >
                <FaVimeoV />
              </a>
              <a
                href="https://pinterest.com/"
                target="_blank"
                aria-label="Pinterest"
                className={socialClass}
              >
                <FaPinterestP />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold">Useful Links</h2>
            <ul className="mt-7.5 flex flex-col gap-4.5">
              <li>
                <Link href="/about" className={linkClass}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/blog" className={linkClass}>
                  News
                </Link>
              </li>
              <li>
                <Link href="#" className={linkClass}>
                  Partners
                </Link>
              </li>
              <li>
                <Link href="#" className={linkClass}>
                  Room Details
                </Link>
              </li>
              <li>
                <Link href="#" className={linkClass}>
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className={linkClass}>
                  Contacts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold">Help?</h2>
            <ul className="mt-7.5 flex flex-col gap-4.5">
              <li>
                <Link href="#" className={linkClass}>
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="#" className={linkClass}>
                  Term &amp; conditions
                </Link>
              </li>
              <li>
                <Link href="#" className={linkClass}>
                  Reporting
                </Link>
              </li>
              <li>
                <Link href="#" className={linkClass}>
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#" className={linkClass}>
                  Support Policy
                </Link>
              </li>
              <li>
                <Link href="#" className={linkClass}>
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <Link href="/" className="flex items-center gap-3.5 pl-1">
              <Image src="/logo.svg" alt="" width={28} height={33} />
              <span className="font-heading text-3xl font-bold">Cabbage</span>
            </Link>
            <p className="mt-5 leading-[1.8]">
              We are a team of designers and developers create high quality
              Magento, Prestashop,
            </p>
            <p className="mt-6 flex items-center gap-2.5 pl-1">
              <SlLocationPin className="text-[17px]" />
              254 Lillian Blvd, Holbrook
            </p>
            <form className="mt-7.5 flex h-13 items-center bg-white pr-1.25 pl-4">
              <input
                type="email"
                aria-label="Email address"
                placeholder="Enter email address"
                className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-[#42518B]"
              />
              <button
                type="submit"
                className="h-10.25 w-27.75 bg-brand text-[15px] text-white transition-colors hover:bg-brand-dark"
              >
                Subscribe
              </button>
            </form>
          </div>
        </Container>

        <div className="bg-white/11">
          <Container className="flex h-16.5 items-center justify-between">
            <p className="pl-2">© TunaThemes 2024 All rights reserved.</p>
            <div className="flex gap-3.5">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} className="h-5.75 w-9 bg-[#DBDBDE]" />
              ))}
            </div>
          </Container>
        </div>
      </footer>
    </>
  );
}
