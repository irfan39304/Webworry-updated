import Image from "next/image";
import { site } from "@/lib/site";

/** The people behind WebWorry. Hidden until real names are added to `team` in lib/site.ts. */
export default function Team() {
  if (!site.team.length) return null;
  return (
    <section className="sec" aria-labelledby="team-title">
      <div className="wrap">
        <div className="head"><h2 id="team-title">Who builds your website.</h2></div>
        <ul className="team">
          {site.team.map((m) => (
            <li key={m.name}>
              {m.photo && <span className="team-pic"><Image src={m.photo} alt={m.name} fill sizes="(max-width: 640px) 100vw, 400px" /></span>}
              <b>{m.name}</b>
              <small>{m.role}</small>
              <p>{m.bio}</p>
              {m.link && <a href={m.link} target="_blank" rel="noopener noreferrer">See {m.name}&apos;s profile</a>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
