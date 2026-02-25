// components/Footer.tsx
import Link from "next/link";
import { Magnetic } from "./MagneticWrapper";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-20 md:py-28 bg-white/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-neutral-900 flex items-center justify-center text-white font-bold text-2xl">
                E
              </div>
              <span className="font-space text-3xl tracking-tight text-neutral-900">
                Elevate Edge
              </span>
            </div>
            <p className="text-neutral-600 max-w-md">
              Turning chaotic operations into scalable, self-sustaining profit
              machines.
            </p>
          </div>

          <div>
            <h5 className="text-lg font-medium mb-6 text-neutral-900">
              Navigation
            </h5>
            <ul className="space-y-4 text-neutral-600 text-sm">
              <li className="hover:text-neutral-900 transition-colors">
                <Link href="/#services" className="w-full">
                  <Magnetic>How We Help</Magnetic>
                </Link>
              </li>
              <li className="hover:text-neutral-900 transition-colors">
                <Link href="/about" className="w-full">
                  <Magnetic>About</Magnetic>
                </Link>
              </li>
              <li className="hover:text-neutral-900 transition-colors">
                <Link href="/contact" className="w-full">
                  <Magnetic>Contact</Magnetic>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-lg font-medium mb-6 text-neutral-900">
              Contact
            </h5>
            <ul className="space-y-4 text-neutral-600 text-sm">
              <li>hello@elevateedge.com</li>
              <li>+1 (555) 123-4567</li>
              <li className="pt-2 w-fit">
                <Magnetic>
                  <Link
                    href="/contact"
                    className="text-neutral-900 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900 transition-colors"
                  >
                    Request Strategy Call →
                  </Link>
                </Magnetic>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-neutral-200 text-center md:text-left text-neutral-500 text-xs">
          <p>
            © {new Date().getFullYear()} Elevate Edge Consulting. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
