import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import Container from "../Container";
import TeamRing from "../icons/TeamRing";

const socials = [
  { label: "Twitter", href: "https://x.com/", Icon: FaTwitter },
  { label: "Facebook", href: "https://facebook.com/", Icon: FaFacebookF },
  { label: "Instagram", href: "https://instagram.com/", Icon: FaInstagram },
  { label: "Twitter", href: "https://x.com/", Icon: FaTwitter },
];

const members = [
  { name: "John Abraham", role: "Consultant" },
  { name: "John Abraham", role: "Organizer" },
  { name: "John Abraham", role: "Manager" },
];

function Member({ name, role }) {
  return (
    <div className="group flex flex-col items-center">
      <div className="relative size-73.75 rounded-full bg-[#E1E1E6]">
        <TeamRing className="pointer-events-none absolute top-[-16.5px] -left-5 scale-90 -rotate-45 text-brand opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-100 motion-reduce:scale-100 motion-reduce:rotate-0 motion-reduce:transition-opacity" />
      </div>

      <h3 className="mt-6.5 font-heading text-[28px] leading-[1.2] font-bold text-ink">
        {name}
      </h3>
      <p className="mt-2.25 text-xl leading-[1.4] text-brand">{role}</p>

      <div className="mt-4.75 flex gap-2.25">
        {socials.map(({ label, href, Icon }, i) => (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="flex size-8.5 items-center justify-center rounded-full bg-brand/18 text-[11px] text-ink transition-colors duration-300 hover:bg-brand hover:text-white"
          >
            <Icon />
          </a>
        ))}
      </div>
    </div>
  );
}

export default function TeamMember() {
  return (
    <section className="pt-13">
      <Container className="flex flex-col items-center gap-y-5">
        <h2 className="font-heading text-[48px] leading-[1.2] font-bold text-ink">
          Team Member
        </h2>
        <p className="text-base leading-[1.2] text-body">
          A highly efficient slip-ring scanner for today&#39;s diagnostic
          requirements.
        </p>

        <div className="mt-15 grid w-full grid-cols-3 gap-x-7.5">
          {members.map((member, i) => (
            <Member key={i} {...member} />
          ))}
        </div>
      </Container>
    </section>
  );
}
