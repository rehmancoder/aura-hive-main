import { Footer } from "@/components/Footer";

/** Every FM Services page shares this footer; the header (in the root layout) follows the address. */
export default function FmLayout({ children }: LayoutProps<"/fm">) {
  return (
    <>
      {children}
      <Footer division="fm" />
    </>
  );
}
