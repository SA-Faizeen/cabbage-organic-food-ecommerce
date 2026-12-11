import Image from "next/image";
import { PiArrowLeftLight, PiArrowRightLight } from "react-icons/pi";
import Container from "./Container";
import SlipRingScanner from "./SlipRingScanner";

function QuoteMark({ className }) {
  return (
    <svg
      width="159"
      height="130"
      viewBox="0 0 159 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute ${className}`}
    >
      <g opacity="0.13">
        <path
          d="M70.4 25.955C71.1831 25.9887 71.9477 25.7108 72.5264 25.1821C73.1052 24.6534 73.4509 23.917 73.488 23.134V14.106C73.488 6.328 66.562 0 58.048 0H15.44C6.926 0 0 6.328 0 14.106V47.957C0 55.735 6.926 62.063 15.44 62.063H35.416C34.716 83.139 25.961 94.095 8.716 95.528C7.98086 95.559 7.28419 95.865 6.7641 96.3855C6.244 96.906 5.93844 97.6028 5.908 98.338V126.389C5.91177 126.78 6.00015 127.166 6.16706 127.52C6.33398 127.874 6.57548 128.187 6.875 128.439C7.46835 128.942 8.22226 129.215 9 129.21C9.058 129.21 9.116 129.21 9.173 129.21C30.451 128.117 46.694 121.426 57.452 109.324C68.097 97.349 73.494 79.852 73.494 57.317V47.207C73.4259 46.435 73.0711 45.7165 72.4995 45.1931C71.9279 44.6698 71.181 44.3795 70.406 44.3795C69.631 44.3795 68.8841 44.6698 68.3125 45.1931C67.7409 45.7165 67.3861 46.435 67.318 47.207V57.313C67.318 98.684 49.243 120.319 12.088 123.356V100.833C21.478 99.499 28.742 95.505 33.705 88.939C38.969 81.973 41.639 71.982 41.639 59.239C41.6019 58.456 41.2562 57.7196 40.6774 57.1909C40.0987 56.6622 39.3341 56.3843 38.551 56.418H15.44C10.332 56.418 6.176 52.618 6.176 47.954V14.106C6.176 9.439 10.331 5.642 15.44 5.642H58.052C63.16 5.642 67.316 9.442 67.316 14.106V23.134C67.3531 23.9163 67.6983 24.652 68.2761 25.1806C68.854 25.7092 69.6175 25.9876 70.4 25.955Z"
          fill="#80B500"
        />
        <path
          d="M142.66 0H100.044C91.5305 0 84.6035 6.328 84.6035 14.106V47.957C84.6035 55.735 91.5295 62.063 100.044 62.063H120.024C119.324 83.139 110.569 94.095 93.3235 95.528C92.5884 95.559 91.8917 95.865 91.3716 96.3855C90.8515 96.906 90.546 97.6028 90.5155 98.338V126.389C90.5193 126.78 90.6077 127.166 90.7746 127.52C90.9415 127.874 91.183 128.187 91.4825 128.439C92.0748 128.941 92.8271 129.214 93.6035 129.21C93.6615 129.21 93.7195 129.21 93.7765 129.21C115.055 128.117 131.298 121.426 142.056 109.324C152.701 97.35 158.098 79.852 158.098 57.317V14.106C158.1 6.328 151.174 0 142.66 0ZM151.924 57.313C151.924 98.684 133.849 120.319 96.6935 123.356V100.833C106.085 99.499 113.348 95.505 118.311 88.939C123.575 81.973 126.245 71.982 126.245 59.239C126.207 58.456 125.862 57.7196 125.283 57.1909C124.704 56.6622 123.94 56.3843 123.157 56.418H100.044C94.9355 56.418 90.7795 52.618 90.7795 47.954V14.106C90.7795 9.439 94.9345 5.642 100.044 5.642H137.098V26.528C137.166 27.3 137.52 28.0185 138.092 28.5418C138.664 29.0652 139.411 29.3555 140.186 29.3555C140.961 29.3555 141.707 29.0652 142.279 28.5418C142.851 28.0185 143.205 27.3 143.274 26.528V5.663C148.095 5.955 151.92 9.62799 151.92 14.106L151.924 57.313Z"
          fill="#80B500"
        />
        <path
          d="M140.194 33.502C139.646 33.5503 139.123 33.7571 138.69 34.0971C138.257 34.4371 137.932 34.8957 137.755 35.417C137.578 35.9383 137.557 36.4999 137.693 37.0334C137.829 37.5668 138.118 38.0491 138.524 38.4214C138.929 38.7938 139.434 39.0401 139.977 39.1306C140.52 39.221 141.078 39.1515 141.582 38.9306C142.087 38.7097 142.516 38.3469 142.818 37.8864C143.12 37.4259 143.281 36.8876 143.282 36.337V36.309C143.245 35.5275 142.898 34.7929 142.319 34.2666C141.74 33.7404 140.976 33.4653 140.194 33.502Z"
          fill="#80B500"
        />
        <path
          d="M70.4093 32.3489C69.6262 32.3153 68.8616 32.5932 68.2828 33.1219C67.7041 33.6506 67.3584 34.387 67.3213 35.1699V35.2289C67.3894 36.0009 67.7442 36.7194 68.3158 37.2428C68.8874 37.7661 69.6343 38.0564 70.4093 38.0564C71.1843 38.0564 71.9312 37.7661 72.5028 37.2428C73.0743 36.7194 73.4292 36.0009 73.4973 35.2289V35.1699C73.4602 34.387 73.1145 33.6506 72.5357 33.1219C71.957 32.5932 71.1924 32.3153 70.4093 32.3489Z"
          fill="#80B500"
        />
      </g>
    </svg>
  );
}

export default function ClientTestimonial({ className = "" }) {
  return (
    <section className={`py-26.25 ${className}`}>
      <Container className="flex flex-col items-center gap-y-5">
        <h2 className="font-heading text-[48px] font-bold text-ink">
          Client Testimonial
        </h2>
        <SlipRingScanner />

        <div className="relative mt-8.5 h-115 w-full">
          <div className="absolute inset-x-25 inset-y-10 bg-brand/20" />
          <QuoteMark className="-top-9.5 left-235.5" />
          <QuoteMark className="-bottom-12.5 left-17.5 rotate-180" />

          <figure className="relative mx-auto h-full w-222.5 bg-white pt-12.5 text-center shadow-[0_20px_60px_rgba(58,66,110,0.1)]">
            <div className="mx-auto size-17.5 rounded-full bg-[#C8C9CF]" />
            <figcaption className="mt-4">
              <p className="font-heading text-xl leading-[1.2] font-bold text-navy">
                Lurch Schpellchek
              </p>
              <p className="mt-1 text-base text-[#9597AA]">UI/UX designer</p>
            </figcaption>
            <blockquote className="mx-auto mt-8.75 max-w-170 text-lg leading-[1.6] text-body">
              What a load of rubbish bits and bobs pear shaped owt to do with me
              bubble and squeak jolly good morish tinkety tonk old fruit, car
              boot my good sir buggered plastered cheeky David, haggle young
              delinquent say so I said bite your arm off easy peasy. Skive off
              it&#39;s all gone to pot buggered.
            </blockquote>

            <div
              aria-hidden="true"
              className="absolute bottom-16 left-1/2 flex -translate-x-1/2 items-center gap-2.5"
            >
              <span className="size-2 rounded-full bg-brand/50" />
              <span className="size-2 rounded-full bg-brand/50" />
              <span className="size-2 rounded-full bg-brand/50" />
              <span className="size-4 rounded-full border border-brand" />
            </div>
          </figure>

          <span aria-hidden="true" className="testimonial-slider-btn left-0">
            <PiArrowLeftLight />
          </span>
          <span aria-hidden="true" className="testimonial-slider-btn right-0">
            <PiArrowRightLight />
          </span>
        </div>
      </Container>
    </section>
  );
}
