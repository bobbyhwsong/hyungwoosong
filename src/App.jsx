import { profile, bio, research, publications, me } from './content';

// "**굵게**" 표기만 지원하는 아주 작은 변환기
function Rich({ text }) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  );
}

const asset = (path) => (/^(https?:|mailto:|#)/.test(path) ? path : import.meta.env.BASE_URL + path);

function Publication({ pub }) {
  return (
    <li className="pub">
      {pub.thumb ? (
        <img className="pub-thumb" src={asset(pub.thumb)} alt="" loading="lazy" />
      ) : (
        <div className="pub-thumb pub-thumb-empty" aria-hidden="true" />
      )}
      <div>
        <p className="pub-title">{pub.title}</p>
        <p className="pub-authors">
          {pub.authors.map((a, i) => (
            <span key={a}>
              {a === me ? <strong>{a}</strong> : a}
              {i < pub.authors.length - 1 && ', '}
            </span>
          ))}
        </p>
        <p className="pub-venue">
          <strong>{pub.venue}</strong>
          {pub.award && <span className="pub-award"> · {pub.award}</span>}
        </p>
        <p className="pub-links">
          {pub.links.map((l) => (
            <a key={l.label} href={asset(l.href)}>[{l.label}]</a>
          ))}
        </p>
      </div>
    </li>
  );
}

export default function App() {
  return (
    <div className="page">
      <header className="top">
        <a className="site-name" href="#">{profile.name}</a>
        <nav>
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href={asset('cv.pdf')}>CV</a>
        </nav>
      </header>

      <main>
        <section className="intro">
          <img className="avatar" src={asset(profile.photo)} alt={profile.name} />
          <div>
            <h1>
              {profile.name} <span className="native">{profile.nameNative}</span>
            </h1>
            <p className="affil">
              {profile.position}
              <br />
              {profile.affiliation}
            </p>
            <p className="links">
              {profile.links.map((l) => (
                <a key={l.label} href={asset(l.href)}>{l.label}</a>
              ))}
            </p>
          </div>
        </section>

        <section className="bio">
          {bio.map((s, i) => (
            <span key={i}><Rich text={s} /> </span>
          ))}
        </section>

        <section id="research">
          <h2>Research</h2>
          {research.map((r) => (
            <div className="area" key={r.title}>
              <h3>{r.title}</h3>
              <p><em>I ask:</em> {r.ask}</p>
              <p><em>I do:</em> {r.do}</p>
            </div>
          ))}
        </section>

        <section id="publications">
          <h2>Selected Publications</h2>
          <ul className="pubs">
            {publications.map((p) => (
              <Publication key={p.title} pub={p} />
            ))}
          </ul>
          <p className="more">
            Full list in my <a href={asset('cv.pdf')}>CV</a>.
          </p>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </div>
  );
}
