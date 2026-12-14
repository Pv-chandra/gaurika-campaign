
import { useState, useEffect, useRef } from "react";
import "./App.css";
import "./Animations.css";

const moments = [
  {
    image: "/images/gaurika-4.jpeg",
    label: "ANCHORING",
    note: "Taking the mic and owning the moment.",
    sticker: "ON THE MIC!",
    className: "photo-pink",
  },
  {
    image: "/images/gaurika-3.jpeg",
    label: "ORGANISING & RUNNING AROUND FOR EVENTS",
    note: "Bringing people and moments together.",
    sticker: "MIC CHECK!",
    className: "photo-yellow",
  },
  {
    image: "/images/gaurika-2.jpeg",
    label: "DANCE TUTOR",
    note: "Bringing the energy to the dance floor.",
    sticker: "GARBA MODE!",
    className: "photo-blue",
  },
];

const roles = [
  {
    title: "Class Representative",
    description:
      "Standing strong for Division D since Day 1. A consistent voice for my division and a trusted point of contact for faculty.",
  },
  {
    title: "Nirvana Member",
    description:
      "From Chaturthi Collection to Garba Workshops, making sure everyone feels included. Bringing people together through the beauty of dance and participation.",
  },
  {
    title: "Mark8inc Member",
    description:
      "Taking the stage as an anchor, driving conversions and serving as the SPOC for the Fireside Chat.",
  },
  {
    title: "Magnus 2.0 – Organising Committee",
    description:
      "Driving operational execution and coordinating across clubs and committees. Connecting people, streamlining collaboration and bringing the campus together.",
  },
];

const confettiPieces = Array.from({ length: 55 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 11) * 0.08}s`,
  duration: `${2.5 + (index % 5) * 0.45}s`,
  rotation: `${index * 47}deg`,
  color: ["#ff5b35", "#d8ff55", "#ffb8d0", "#fff0a8", "#ffffff"][
    index % 5
  ],
}));

function App() {
  const [voted, setVoted] = useState(false);
  const [noPosition, setNoPosition] = useState({
    left: 85,
    top: 25,
  });

  const successRef = useRef(null);

  // Reveal sections and cards when they enter the screen.
  useEffect(() => {
    const elements = document.querySelectorAll(
      ".intro, .section-heading, .moment-card, .experience > .eyebrow, .experience > h2, .experience-intro, .role-card, .manifesto > *, .vote-question"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((element) => {
      element.classList.add("reveal-on-scroll");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [voted]);

  // Move the NO button to a new position.
  function moveNo() {
    const positions = [
      { left: 12, top: 18 },
      { left: 88, top: 18 },
      { left: 12, top: 82 },
      { left: 88, top: 82 },
      { left: 50, top: 10 },
      { left: 50, top: 90 },
      { left: 85, top: 50 },
      { left: 15, top: 50 },
      { left: 30, top: 85 },
      { left: 70, top: 15 },
    ];

    const farPositions = positions.filter((position) => {
      const distance = Math.hypot(
        position.left - noPosition.left,
        position.top - noPosition.top
      );

      return distance > 40;
    });

    const choices = farPositions.length > 0 ? farPositions : positions;
    const next = choices[Math.floor(Math.random() * choices.length)];

    setNoPosition(next);
  }

  function celebrateVote() {
    setVoted(true);

    setTimeout(() => {
      successRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 100);
  }

  return (
    <div className="site-shell">
      <nav className="navbar">
        <a className="logo" href="#home">
          GV<span>✳</span>
        </a>

        <div className="nav-links">
          <a href="#about">THE STORY</a>
          <a href="#experience">EXPERIENCE</a>
          <a href="#vote">THE QUESTION</a>
        </div>

        <a className="nav-cta" href="#vote">
          LET'S VOTE ♥
        </a>
      </nav>

      <main>
        <section className="hero section-pad" id="home">
          <div className="hero-copy hero-enter">
            <p className="eyebrow">
              YOUR CAMPUS. YOUR VOICE. YOUR VP.
            </p>

            <h1>
              NOT JUST A
              <span>CANDIDATE.</span>
              <span className="orange-text">YOUR GO-TO</span>
              <span>PERSON.</span>
            </h1>

            <p className="hero-description">
              Morning, noon or midnight — need someone you can count on,
              anytime? Your voice, your support, your go-to person on campus!
            </p>

            <a className="primary-button" href="#about">
              GET TO KNOW GAURIKA <span>↗</span>
            </a>

            <span className="hand-note">
              * always around, always listening
            </span>
          </div>

          <div className="hero-visual hero-photo-enter">
            <div className="hero-sun">✳</div>

            <div className="hero-photo">
              <img
                src="/images/gaurika-1.jpeg"
                alt="Gaurika in a suit"
              />
            </div>

            <div className="hero-sticker">
              GAURIKA<br />FOR VP!
            </div>

            <div className="hero-caption">
              THE NEXT CHAPTER STARTS HERE ↗
            </div>

            <span className="hero-sparkle sparkle-one">✦</span>
            <span className="hero-sparkle sparkle-two">✳</span>
          </div>

          <div className="hero-bottom">
            SCROLL TO MEET YOUR NEXT VP ↓
          </div>
        </section>

        <section className="intro section-pad" id="about">
          <p className="eyebrow">A LITTLE INTRODUCTION</p>

          <h2>
            YOU'VE SEEN HER
            <span> AROUND CAMPUS.</span>
          </h2>

          <p className="intro-text">
            Maybe on stage, maybe on the dance floor, maybe making an event
            happen behind the scenes. Different roles, same energy:
            showing up and getting things done.
          </p>

          <div className="doodle-line">
            ✳ &nbsp; MANY HATS. ONE GAURIKA. &nbsp; ✳
          </div>
        </section>

        <section className="moments section-pad">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE MANY SIDES OF GAURIKA</p>
              <h2>
                CAUGHT IN THE <span>MOMENT.</span>
              </h2>
            </div>

            <span className="heading-doodle">
              little snapshots ↙
            </span>
          </div>

          <div className="moments-grid">
            {moments.map((moment, index) => (
              <article
                className={`moment-card ${moment.className}`}
                key={moment.image}
              >
                <div className="tape"></div>

                <div className="moment-photo">
                  <img src={moment.image} alt={moment.label} />
                </div>

                <span className="moment-sticker">
                  {moment.sticker}
                </span>

                <p className="moment-label">{moment.label}</p>
                <p className="moment-note">{moment.note}</p>

                <span className="moment-number">
                  0{index + 1}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-pad" id="experience">
          <p className="eyebrow">
            NOT JUST WORDS. REAL INVOLVEMENT.
          </p>

          <h2>
            A LITTLE <span>EXPERIENCE.</span>
          </h2>

          <p className="experience-intro">
            From representing the class to being part of campus communities,
            every experience has been a chance to learn, contribute and show up.
          </p>

          <div className="roles-grid">
            {roles.map((role, index) => (
              <div className="role-card" key={role.title}>
                <span className="role-number">0{index + 1}</span>
                <h3>{role.title}</h3>
                <p className="role-description">{role.description}</p>
                <span className="role-star">✳</span>
              </div>
            ))}
          </div>
        </section>

        <section className="manifesto section-pad">
          <p className="eyebrow">
            HERE'S WHAT IT COMES DOWN TO
          </p>

          <h2>
            YOUR VOICE.
            <span> YOUR SUPPORT.</span>
            YOUR <span className="lime-text">GO-TO VP.</span>
          </h2>

          <p>
            Someone who listens, participates and is ready to be there.
          </p>

          <span className="manifesto-doodle">
            ✦ ALWAYS IN YOUR CORNER ✦
          </span>
        </section>

        <section className="final-cta section-pad" id="vote">
          {!voted ? (
            <div className="vote-question">
              <p className="eyebrow">ONE LAST QUESTION...</p>

              <h2>
                SO, WILL YOU
                <span>VOTE FOR GAURIKA?</span>
              </h2>

              <p className="vote-line">
                YOU KNOW THE ANSWER. WE KNOW THE ANSWER. 😉
              </p>

              <div className="answer-area">
                <button
                  className="yes-button"
                  onClick={celebrateVote}
                >
                  YES! ♥
                </button>

                <button
                  className="no-button"
                  style={{
                    left: `${noPosition.left}%`,
                    top: `${noPosition.top}%`,
                  }}
                  onMouseEnter={moveNo}
                  onTouchStart={moveNo}
                  onFocus={moveNo}
                  onClick={moveNo}
                >
                  NO 🙃
                </button>
              </div>

              <p className="little-note">
                Psst... try catching the NO button!
              </p>
            </div>
          ) : (
            <div className="success-screen" ref={successRef}>
              <div className="confetti-layer" aria-hidden="true">
                {confettiPieces.map((piece) => (
                  <span
                    key={piece.id}
                    className="confetti-piece"
                    style={{
                      left: piece.left,
                      backgroundColor: piece.color,
                      animationDelay: piece.delay,
                      animationDuration: piece.duration,
                      "--confetti-rotation": piece.rotation,
                    }}
                  />
                ))}
              </div>

              <span className="success-star">✳</span>

              <p className="eyebrow">
                WE KNEW YOU'D SAY YES!
              </p>

              <h2>
                YOU MADE
                <span>THE RIGHT CHOICE!</span>
              </h2>

              <p className="vote-line">
                GAURIKA VERMA FOR VICE PRESIDENT!
              </p>

              <div className="final-sticker">
                YOUR VOICE.<br />YOUR VP. ♥
              </div>

              <p className="success-footer">
                SEE YOU ON THE OTHER SIDE OF CHANGE! ✳
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">
          GV<span>✳</span>
        </a>

        <p>MADE WITH ♥ FOR GAURIKA VERMA</p>

        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
