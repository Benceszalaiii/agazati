import Link from "next/link";
import { IconArrowRight } from "@tabler/icons-react";

export default function NotFound() {
  return (
    <main className="study-not-found">
      <h1>A keresett oldal nem található.</h1>
      <p>A kezdőlapon megtalálod az összes témakört és a gyakorlófeladatokat.</p>
      <Link href="/" className="study-button">Vissza a kezdőlapra <IconArrowRight size={19} aria-hidden="true" /></Link>
    </main>
  );
}
