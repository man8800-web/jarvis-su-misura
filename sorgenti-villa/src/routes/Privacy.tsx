// @ts-nocheck
import { Link } from "@tanstack/react-router";
import { Fragment, useEffect } from "react";
import { EMAIL } from "../content";
import { LANGS, TT, useLang } from "../i18n";

export function Privacy() {
  const [lang, setLang, L] = useLang();
  const P = L.priv;
  useEffect(() => { try { document.title = P.title; } catch {} }, [lang]);
  return (
    <div className="pagina-legale">
      <Link to="/" className="logo">Jarvis <em>su misura</em></Link>
      <div className="lingua-riga" role="group" aria-label={L.ui.lingua_aria}>
        {LANGS.map((c) => <button key={c} type="button" lang={c} aria-pressed={c === lang} className={c === lang ? "on" : ""} onClick={() => setLang(c)}>{c.toUpperCase()}</button>)}
      </div>
      <h1>{P.h1}</h1>
      {P.s.map((x, i) => (
        <Fragment key={i}>
          <h2>{x[0]}</h2>
          <p>{x[1]}{i === 0 && <><a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}{i === 6 && <>{EMAIL}{P.diritti_fine}</>}</p>
        </Fragment>
      ))}
      <p><Link to="/">{P.back}</Link></p>
    </div>
  );
}
