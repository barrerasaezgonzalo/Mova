import Image from "next/image";
import Link from "next/link";

export function Dock() {
  return (
    <div className="flex flex-col items-center rounded-lg border border-zinc-800 bg-zinc-900/90 p-2 shadow-lg backdrop-blur-sm opacity-50 hover:opacity-100 transition-opacity duration-300">
      <Link
        href="https://portfolio-5lcr.vercel.app/"
        title="Personal portfolio showcasing my work, projects, technical skills, and experience building digital products."
        target="_blank"
        rel="noopener noreferrer"
        className="cursor-pointer text-zinc-500 transition hover:text-white"
      >
        <Image src="/g.png" alt="Portfolio" width={20} height={20} />
      </Link>

      <div className="flex max-h-0 flex-col items-center gap-4 overflow-hidden opacity-0 transition-all duration-1200 group-hover:max-h-60 group-hover:py-1 group-hover:opacity-100 group-focus-within:max-h-60 group-focus-within:py-1 group-focus-within:opacity-100">
        <Link
          href="https://talo-plum.vercel.app/login"
          title="A personal wellness application that turns how you feel into small, concrete, and realistic actions."
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer pt-4 text-zinc-500 transition hover:text-white"
        >
          <Image src="/talo.png" alt="Talo" width={20} height={20} />
        </Link>

        <Link
          href="https://password-security-api-r0y8.onrender.com/"
          title="Generate cryptographically secure passwords and evaluate the strength of existing ones."
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer text-zinc-500 transition hover:text-white"
        >
          <Image
            src="/password-api.png"
            alt="Password Security API"
            width={20}
            height={20}
          />
        </Link>

        <Link
          href="https://refine-steel.vercel.app/"
          title="Turn rough ideas into better prompts."
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer text-zinc-500 transition hover:text-white"
        >
          <Image src="/refine.png" alt="Refine" width={20} height={20} />
        </Link>

        <Link
          href="https://rise-inky-rho.vercel.app/login"
          title="A personal wellness application that turns how you feel into small, concrete, and realistic actions."
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer text-zinc-500 transition hover:text-white"
        >
          <Image src="/rise.png" alt="Rise" width={20} height={15} />
        </Link>
      </div>
    </div>
  );
}
