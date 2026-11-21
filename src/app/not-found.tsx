import { ButtonLink, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="smoke flex min-h-[70svh] flex-col items-center justify-center gap-6 px-6 pt-24 text-center">
      <Eyebrow>404</Eyebrow>
      <h1 className="t-display text-4xl sm:text-6xl">Off the floor</h1>
      <p className="t-prose">That page does not exist. Head back to the start.</p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </div>
  );
}
