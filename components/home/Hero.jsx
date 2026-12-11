import Link from "next/link";
import BgImage from "./BgImage";
import Container from "../Container";
import OverlayBar from "./OverlayBar";

export default function Hero() {
  return (
    <section className="relative">
      <Link href="/shop" aria-label="Shop organic products">
        <BgImage className="aspect-1920/762" src="/hero_image.png" />
      </Link>

      <div className="absolute inset-x-0 bottom-0 z-10 translate-y-24">
        <Container>
          <OverlayBar />
        </Container>
      </div>
    </section>
  );
}
