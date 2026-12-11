import React from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import PageBanner from "@/components/PageBanner";
import Calendar from "@/components/icons/Calendar";
import StarsRow from "@/components/StarsRow";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPlay, FaChevronLeft, FaChevronRight, FaRegComment } from "react-icons/fa";
import { PiArrowRightBold } from "react-icons/pi";
import cardImg from "@/images/card_placeholder.png";
import featuredImg from "@/images/featured_item_placeholder.png";
import placeholderImg from "@/images/place_holder.png";

export default function BlogPage() {
  const categories = [
    { name: "Vegetables items", count: 14, active: true },
    { name: "Herbal Medicine", count: 21, active: false },
    { name: "Olive Oil massage", count: 17, active: false },
    { name: "Organic Foods", count: 9, active: false },
    { name: "Fishes & meats", count: 265, active: false },
  ];

  const latestBlogs = [
    {
      date: "27 July, 2020",
      title: "It is a long established Cont popular traditional",
      image: cardImg,
    },
    {
      date: "27 July, 2020",
      title: "Contrary to popular tradi lorem ipsum is not simply",
      image: cardImg,
    },
    {
      date: "27 July, 2020",
      title: "Lorem ipsum has been the industry's standard dummy",
      image: cardImg,
    },
    {
      date: "27 July, 2020",
      title: "It is a long established Cont popular traditional",
      image: cardImg,
    },
  ];

  const tags = ["Business", "Healthy", "Organic", "pastas", "Toamtos", "Topics"];

  return (
    <main className="bg-white">
      <PageBanner title="Blog Page" page="Blog" />

      <Container className="py-24">
        <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-3">
          {/* Main Content Feed (2 columns width) */}
          <div className="lg:col-span-2 flex flex-col gap-y-16">
            {/* Blog Post 1 */}
            <article className="relative pb-12">
              <div className="relative h-110 w-full overflow-hidden bg-[#EAEAEA]">
                <Image
                  src={featuredImg}
                  alt="Blog post 1"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative z-10 mx-8 -mt-37 rounded bg-white p-10 shadow-[0px_0px_50px_rgba(80,89,117,0.12)] md:mx-12">
                <div className="flex items-center gap-x-3 text-sm text-[#7A7E90]">
                  <div className="flex items-center gap-x-1.5">
                    <Calendar className="text-brand" />
                    <span>July 27, 2020</span>
                  </div>
                  <span>|</span>
                  <div className="flex items-center gap-x-1.5">
                    <FaRegComment className="text-brand text-xs" />
                    <span>1 Comments</span>
                  </div>
                </div>

                <h2 className="mt-3.5 mb-4 font-heading text-[28px] font-bold text-ink hover:text-brand transition-colors leading-tight">
                  <Link href="/blog">Lorem Ipsum has been the industry&#39;s standard dummy text ever since</Link>
                </h2>

                <p className="mb-6 text-base leading-[1.8] text-body">
                  It is a long established fact that a reader will be distracted by the readable looking at its layout. The point of using Lorem Ipsum is that
                </p>

                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 font-heading font-bold text-brand hover:text-brand-dark transition-colors"
                >
                  Read More <span className="flex size-5 items-center justify-center rounded-full bg-brand text-white text-[10px]"><PiArrowRightBold /></span>
                </Link>
              </div>
            </article>

            {/* Blog Post 2 (with Carousel Arrows) */}
            <article className="relative pb-12">
              <div className="relative h-110 w-full overflow-hidden bg-[#EAEAEA] flex items-center justify-between px-8">
                <Image
                  src={cardImg}
                  alt="Blog post 2"
                  fill
                  className="object-cover"
                />
                <button aria-label="Previous slide" className="relative z-10 flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-md hover:bg-brand-dark cursor-pointer transition-transform hover:scale-105">
                  <FaChevronLeft />
                </button>
                <button aria-label="Next slide" className="relative z-10 flex size-12 items-center justify-center rounded-full bg-brand text-white shadow-md hover:bg-brand-dark cursor-pointer transition-transform hover:scale-105">
                  <FaChevronRight />
                </button>
              </div>
              <div className="relative z-10 mx-8 -mt-24 rounded bg-white p-10 shadow-[0px_0px_50px_rgba(80,89,117,0.12)] md:mx-12">
                <div className="flex items-center gap-x-3 text-sm text-[#7A7E90]">
                  <div className="flex items-center gap-x-1.5">
                    <Calendar className="text-brand" />
                    <span>July 27, 2020</span>
                  </div>
                  <span>|</span>
                  <div className="flex items-center gap-x-1.5">
                    <FaRegComment className="text-brand text-xs" />
                    <span>1 Comments</span>
                  </div>
                </div>

                <h2 className="mt-3.5 mb-4 font-heading text-[28px] font-bold text-ink hover:text-brand transition-colors leading-tight">
                  <Link href="/blog">What is Lorem Ipsum Lorem Ipsum is simply dummy text of the printing</Link>
                </h2>

                <p className="mb-6 text-base leading-[1.8] text-body">
                  It is a long established fact that a reader will be distracted by the readable looking at its layout. The point of using Lorem Ipsum is that
                </p>

                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 font-heading font-bold text-brand hover:text-brand-dark transition-colors"
                >
                  Read More <span className="flex size-5 items-center justify-center rounded-full bg-brand text-white text-[10px]"><PiArrowRightBold /></span>
                </Link>
              </div>
            </article>

            {/* Blog Post 3 (with Video Play Button) */}
            <article className="relative pb-12">
              <div className="relative h-110 w-full overflow-hidden bg-[#EAEAEA] flex items-center justify-center">
                <Image
                  src={cardImg}
                  alt="Blog post 3 video"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <button
                  aria-label="Play video"
                  className="relative z-10 flex size-16 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform hover:scale-110 cursor-pointer"
                >
                  <FaPlay className="ml-1 text-xl" />
                </button>
              </div>
              <div className="relative z-10 mx-8 -mt-24 rounded bg-white p-10 shadow-[0px_0px_50px_rgba(80,89,117,0.12)] md:mx-12">
                <div className="flex items-center gap-x-3 text-sm text-[#7A7E90]">
                  <div className="flex items-center gap-x-1.5">
                    <Calendar className="text-brand" />
                    <span>July 27, 2020</span>
                  </div>
                  <span>|</span>
                  <div className="flex items-center gap-x-1.5">
                    <FaRegComment className="text-brand text-xs" />
                    <span>1 Comments</span>
                  </div>
                </div>

                <h2 className="mt-3.5 mb-4 font-heading text-[28px] font-bold text-ink hover:text-brand transition-colors leading-tight">
                  <Link href="/blog">Generate Lorem Ipsum placeholder text for use in your graphic</Link>
                </h2>

                <p className="mb-6 text-base leading-[1.8] text-body">
                  It is a long established fact that a reader will be distracted by the readable looking at its layout. The point of using Lorem Ipsum is that
                </p>

                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 font-heading font-bold text-brand hover:text-brand-dark transition-colors"
                >
                  Read More <span className="flex size-5 items-center justify-center rounded-full bg-brand text-white text-[10px]"><PiArrowRightBold /></span>
                </Link>
              </div>
            </article>

            {/* Blog Post 4 */}
            <article className="relative pb-12">
              <div className="relative h-110 w-full overflow-hidden bg-[#EAEAEA]">
                <Image
                  src={featuredImg}
                  alt="Blog post 4"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative z-10 mx-8 -mt-24 rounded bg-white p-10 shadow-[0px_0px_50px_rgba(80,89,117,0.12)] md:mx-12">
                <div className="flex items-center gap-x-3 text-sm text-[#7A7E90]">
                  <div className="flex items-center gap-x-1.5">
                    <Calendar className="text-brand" />
                    <span>July 27, 2020</span>
                  </div>
                  <span>|</span>
                  <div className="flex items-center gap-x-1.5">
                    <FaRegComment className="text-brand text-xs" />
                    <span>1 Comments</span>
                  </div>
                </div>

                <h2 className="mt-3.5 mb-4 font-heading text-[28px] font-bold text-ink hover:text-brand transition-colors leading-tight">
                  <Link href="/blog">Simply popular belief tradition Reference about Lorem Ipsum, giving informat</Link>
                </h2>

                <p className="mb-6 text-base leading-[1.8] text-body">
                  It is a long established fact that a reader will be distracted by the readable looking at its layout. The point of using Lorem Ipsum is that
                </p>

                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 font-heading font-bold text-brand hover:text-brand-dark transition-colors"
                >
                  Read More <span className="flex size-5 items-center justify-center rounded-full bg-brand text-white text-[10px]"><PiArrowRightBold /></span>
                </Link>
              </div>
            </article>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-3 pt-6">
              <button aria-label="Previous page" className="flex size-10 items-center justify-center rounded-full text-gray-400 hover:text-brand transition-colors cursor-pointer">
                <FaChevronLeft className="text-xs" />
              </button>
              <button className="flex size-10 items-center justify-center rounded-full bg-brand font-bold text-white shadow cursor-pointer">
                1
              </button>
              <button className="flex size-10 items-center justify-center rounded-full font-bold text-ink hover:bg-brand hover:text-white transition-colors cursor-pointer">
                2
              </button>
              <button className="flex size-10 items-center justify-center rounded-full font-bold text-ink hover:bg-brand hover:text-white transition-colors cursor-pointer">
                3
              </button>
              <button className="flex size-10 items-center justify-center rounded-full font-bold text-ink hover:bg-brand hover:text-white transition-colors cursor-pointer">
                4
              </button>
              <button aria-label="Next page" className="flex size-10 items-center justify-center rounded-full text-ink hover:text-brand transition-colors cursor-pointer">
                <FaChevronRight className="text-xs" />
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="mt-12 lg:mt-0 lg:pl-6">
            {/* Author Profile */}
            <div className="mb-10 rounded-[10px] border border-gray-100 p-6 text-center shadow-sm">
              <div className="mx-auto mb-4 size-24 overflow-hidden rounded-full bg-gray-200">
                <Image src={placeholderImg} alt="Jehnny Rose" width={96} height={96} />
              </div>
              <h3 className="font-heading text-lg font-bold text-ink">Jehnny Rose</h3>
              <p className="text-xs text-gray-500">Traveller/Photographer</p>
              <div className="my-2 flex justify-center">
                <StarsRow />
              </div>
              <p className="mb-6 text-sm text-body">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore
              </p>
              <div className="flex justify-center gap-3">
                <a href="#" className="flex size-8 items-center justify-center rounded-full bg-gray-100 text-ink hover:bg-brand hover:text-white">
                  <FaFacebookF className="text-xs" />
                </a>
                <a href="#" className="flex size-8 items-center justify-center rounded-full bg-gray-100 text-ink hover:bg-brand hover:text-white">
                  <FaTwitter className="text-xs" />
                </a>
                <a href="#" className="flex size-8 items-center justify-center rounded-full bg-gray-100 text-ink hover:bg-brand hover:text-white">
                  <FaInstagram className="text-xs" />
                </a>
                <a href="#" className="flex size-8 items-center justify-center rounded-full bg-gray-100 text-ink hover:bg-brand hover:text-white">
                  <FaLinkedinIn className="text-xs" />
                </a>
              </div>
            </div>

            {/* Search Widget */}
            <div className="mb-10 rounded-[10px] border border-gray-100 p-6 shadow-sm">
              <h3 className="mb-4 font-heading text-lg font-bold text-ink">
                Serach <span className="text-gray-300">---</span>
              </h3>
              <div className="flex items-center overflow-hidden rounded border border-gray-200">
                <input
                  type="text"
                  placeholder="Search For Posts"
                  className="w-full bg-transparent px-4 py-2.5 text-sm text-ink outline-none"
                />
                <button aria-label="Search" className="flex items-center justify-center bg-brand px-4 py-3 text-white hover:bg-brand-dark cursor-pointer">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </button>
              </div>
            </div>

            {/* Categories Widget */}
            <div className="mb-10 rounded-[10px] border border-gray-100 p-6 shadow-sm">
              <h3 className="mb-4 font-heading text-lg font-bold text-ink">
                Catagories <span className="text-gray-300">---</span>
              </h3>
              <ul className="flex flex-col gap-y-2">
                {categories.map((cat, i) => (
                  <li key={i}>
                    <Link
                      href="#"
                      className={`flex items-center justify-between rounded px-4 py-2.5 text-sm transition-colors ${
                        cat.active
                          ? "bg-brand text-white font-bold"
                          : "bg-gray-50 text-ink hover:bg-gray-100"
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span>({cat.count < 10 ? `0${cat.count}` : cat.count})</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Latest Blogs Widget */}
            <div className="mb-10 rounded-[10px] border border-gray-100 p-6 shadow-sm">
              <h3 className="mb-6 font-heading text-lg font-bold text-ink">
                Leatest Blogs <span className="text-gray-300">---</span>
              </h3>
              <div className="flex flex-col gap-y-4">
                {latestBlogs.map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <div className="size-20 shrink-0 overflow-hidden rounded bg-gray-100">
                      <Image src={item.image} alt={item.title} width={80} height={80} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <span className="text-xs text-gray-400">{item.date}</span>
                      <h4 className="font-heading text-sm font-bold text-ink hover:text-brand transition-colors line-clamp-2">
                        <Link href="#">{item.title}</Link>
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Follow Us Widget */}
            <div className="mb-10 rounded-[10px] border border-gray-100 p-6 shadow-sm">
              <h3 className="mb-4 font-heading text-lg font-bold text-ink">
                Follow Us <span className="text-gray-300">---</span>
              </h3>
              <div className="flex gap-3">
                <a href="#" className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-ink hover:bg-brand hover:text-white">
                  <FaFacebookF />
                </a>
                <a href="#" className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-ink hover:bg-brand hover:text-white">
                  <FaTwitter />
                </a>
                <a href="#" className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-ink hover:bg-brand hover:text-white">
                  <FaInstagram />
                </a>
                <a href="#" className="flex size-10 items-center justify-center rounded-full bg-gray-100 text-ink hover:bg-brand hover:text-white">
                  <FaLinkedinIn />
                </a>
              </div>
            </div>

            {/* Tags / Categories Widget */}
            <div className="rounded-[10px] border border-gray-100 p-6 shadow-sm">
              <h3 className="mb-4 font-heading text-lg font-bold text-ink">
                Catagories <span className="text-gray-300">---</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <Link
                    key={i}
                    href="#"
                    className="rounded border border-gray-200 px-4 py-1.5 text-sm text-ink transition-colors hover:bg-brand hover:border-brand hover:text-white"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}
