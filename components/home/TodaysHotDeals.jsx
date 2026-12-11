import Link from "next/link";
import Container from "../Container";

function CountdownItem({ value, label, active = false }) {
  return (
    <div className="flex w-14.25 flex-col items-center">
      <div
        className={`flex size-14.25 items-center justify-center rounded-full text-lg font-bold ${
          active
            ? "bg-brand text-white"
            : "bg-white text-brand shadow-[0_3px_10px_#E6E4D9]"
        }`}
      >
        {value}
      </div>
      <span className="mt-2.25 font-heading text-[15px] leading-[1.2] whitespace-nowrap text-navy">
        {label}
      </span>
    </div>
  );
}

export default function TodaysHotDeal() {
  return (
    <section
      className="overflow-hidden bg-[#F7F5EB] bg-size-[100%_auto] bg-top bg-no-repeat"
      style={{ backgroundImage: 'url("/hot_deal_bg.png")' }}
    >
      <Container className="py-29.75">
        <div className="ml-157 max-w-135">
          <p className="leading-snug font-bold text-brand">Todays Hot Deals</p>
          <h2 className="mt-1.5 font-heading text-[50px] leading-[1.2] font-bold text-ink">
            Original Stock Honey Combo Package
          </h2>
          <p className="mt-4.5 max-w-107.5 leading-[1.8] text-body">
            Cur tantas regiones barbarorum obiit, tot maria transmist summo bono
            fruitur id est voluptate barbarorum
          </p>

          <div className="mt-5.25 flex gap-8.25">
            <CountdownItem value="02" label="Days" />
            <CountdownItem value="14" label="Hours" />
            <CountdownItem value="42" label="Minutes" active />
            <CountdownItem value="59" label="Seconds" />
          </div>

          <div className="mt-7.75 flex items-center gap-4.75">
            <Link
              href="/shop"
              className="flex h-10.75 w-32.5 items-center justify-center bg-brand text-[15px] font-bold text-white transition-colors hover:bg-brand-dark"
            >
              Shop Now
            </Link>
            <Link
              href="/shop"
              className="text-[15px] font-bold text-brand underline"
            >
              Deal of The Day
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
