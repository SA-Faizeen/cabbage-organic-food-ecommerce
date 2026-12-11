import React from "react";
import { FiChevronDown, FiMessageSquare } from "react-icons/fi";
import { PiArrowRightLight } from "react-icons/pi";
import Container from "../Container";
import AccountIcon from "../icons/AccountIcon";
import Address from "../icons/Address";
import Mail from "../icons/Mail";
import Messages from "../icons/Messages";
import Phone from "../icons/Phone";
import PhoneNumber from "../icons/PhoneNumber";
import ContactInfo from "./ContactInfo";

const fieldClass =
  "h-11.75 w-full border border-transparent bg-[#F5F5F7] pt-1 pr-12 pl-4.25 text-base text-ink outline-none transition-colors placeholder:text-ink focus:border-brand";
const iconClass =
  "pointer-events-none absolute right-4.75 text-ink transition-colors group-focus-within:text-brand";

export default function ContactForm() {
  const contactInfo = [
    {
      icon: PhoneNumber,
      title: "Phone Number:",
      subtitle: "Head office: (210) 123 451",
    },
    {
      icon: Messages,
      title: "Mail Address:",
      subtitle: "webecyenvato12@gmail.com",
    },
    {
      icon: Address,
      title: "Office Address::",
      subtitle: "254 Lillian Blvd, Holbrook",
    },
  ];

  return (
    <section className="py-30">
      <Container className="flex justify-center">
        <div className="flex gap-x-22.25 px-17.5 py-27 shadow-[0px_0px_64px_rgba(80,89,117,0.129)]">
          <div>
            <h2 className="mb-12.5 w-99.25 font-heading text-[42px] font-bold">
              Feel free to contact us for any query.
            </h2>
            <div className="flex flex-col gap-y-9.25">
              {contactInfo.map(({ icon, title, subtitle }, i) => (
                <ContactInfo
                  key={i}
                  Icon={icon}
                  title={title}
                  subtitle={subtitle}
                />
              ))}
            </div>
          </div>

          <form className="w-136">
            <div className="grid grid-cols-2 gap-x-3.5">
              <div className="group relative">
                <input
                  type="text"
                  name="firstName"
                  autoComplete="given-name"
                  required
                  aria-label="First name"
                  placeholder="First Name*"
                  className={fieldClass}
                />
                <AccountIcon className={`${iconClass} top-1/2 h-4 w-auto -translate-y-1/2`} />
              </div>
              <div className="group relative">
                <input
                  type="text"
                  name="lastName"
                  autoComplete="family-name"
                  required
                  aria-label="Last name"
                  placeholder="Last Name*"
                  className={fieldClass}
                />
                <AccountIcon className={`${iconClass} top-1/2 h-4 w-auto -translate-y-1/2`} />
              </div>
            </div>

            <div className="mt-10.25 grid grid-cols-2 gap-x-3.5">
              <div className="group relative">
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  aria-label="Mail address"
                  placeholder="Mail Address"
                  className={fieldClass}
                />
                <Mail className={`${iconClass} top-1/2 h-2.5 w-auto -translate-y-1/2`} />
              </div>
              <div className="group relative">
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  aria-label="Phone number"
                  placeholder="Phone Number"
                  className={fieldClass}
                />
                <Phone className={`${iconClass} top-1/2 w-auto -translate-y-1/2`} />
              </div>
            </div>

            <div className="group relative mt-10">
              <select
                name="product"
                defaultValue=""
                aria-label="Choose product"
                className={`${fieldClass} appearance-none`}
              >
                <option value="" disabled>
                  Choose Product
                </option>
                <option>Fresh Juices</option>
                <option>Organic Vegetables</option>
                <option>Dried Fruits</option>
                <option>Bread &amp; Cake</option>
              </select>
              <FiChevronDown className={`${iconClass} top-1/2 -translate-y-1/2 text-xl`} />
            </div>

            <div className="group relative mt-11.25">
              <textarea
                name="message"
                aria-label="Message"
                placeholder="Enter Message"
                className={`${fieldClass} h-49 resize-none pt-6.25 leading-snug`}
              />
              <FiMessageSquare className={`${iconClass} top-7 text-[13px]`} />
            </div>

            <button
              type="submit"
              className="mt-9 flex h-14.5 w-52.25 cursor-pointer items-center gap-3.75 bg-brand pl-7.5 text-lg text-white transition-colors hover:bg-brand-dark"
            >
              Submit Request
              <PiArrowRightLight className="text-[15px]" />
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
