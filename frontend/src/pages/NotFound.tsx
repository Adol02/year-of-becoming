import { usePageTitle } from "../hooks";
import { InkButton } from "../components";

export default function NotFound() {
  usePageTitle("Missing page");
  return (
    <div className="px-6 py-24 text-center">
      <p className="font-hand text-4xl text-sea">This page is not in the scrapbook.</p>
      <h1 className="mt-2 font-serif text-5xl">Lost between chapters.</h1>
      <div className="mt-6">
        <InkButton to="/">Return home</InkButton>
      </div>
    </div>
  );
}
