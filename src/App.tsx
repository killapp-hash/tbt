import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'maths', label: 'Maths' },
  { id: 'english', label: 'English' },
  { id: 'social-studies', label: 'Social Studies' },
  { id: 'science', label: 'Science' },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

function getSectionFromHash(): SectionId {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  const match = SECTIONS.find((section) => section.id === hash);
  return match ? match.id : 'overview';
}

export default function App() {
  const [activeId, setActiveId] = useState<SectionId>(() => getSectionFromHash());
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setActiveId(getSectionFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelect = (id: SectionId) => {
    setActiveId(id);
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  const activeSection = SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0];

  return (
    <div className="min-h-screen bg-[#fbf9f4] text-[#171717] font-sans selection:bg-[#3390ff] selection:text-white">
      <header className="border-b border-[#e6e2d8] bg-[#fbf9f4]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-6 py-3.5 md:flex-row md:items-center md:justify-between md:gap-8 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <h1 className="justify-self-start text-[18px] font-black tracking-[-0.02em] text-[#171717] whitespace-nowrap shrink-0">
            The Bear Tutoring
          </h1>

          <nav
            aria-label="Sections"
            role="tablist"
            className="flex flex-wrap items-center gap-x-6 gap-y-1 md:flex-nowrap md:gap-x-7 lg:justify-self-center"
          >
            {SECTIONS.map((section) => {
              const isActive = section.id === activeId;
              return (
                <button
                  key={section.id}
                  id={`tab-${section.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  aria-controls={`panel-${section.id}`}
                  onClick={() => handleSelect(section.id)}
                  className={`relative min-h-[40px] px-0.5 py-2 text-[14px] tracking-normal transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171717] ${
                    isActive
                      ? 'font-semibold text-[#171717]'
                      : 'font-normal text-[#5c5a54] hover:text-[#171717]'
                  }`}
                >
                  {section.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-1.5 h-[2px] bg-[#171717] transition-opacity duration-150 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </header>

      <main className="mx-auto max-w-[1200px] px-6 py-10 md:px-10 md:py-12">
        <section
          key={activeSection.id}
          id={`panel-${activeSection.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeSection.id}`}
          className={
            activeSection.id === 'overview'
              ? 'grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-14'
              : ''
          }
        >
          {activeSection.id === 'overview' ? (
            <div className="min-w-0 space-y-8">
              <div className="space-y-3">
                <p className="text-[12px] font-bold tracking-[0.12em] text-[#5c5a54]">
                  OVERVIEW.
                </p>
                <h2 className="text-[18px] font-semibold tracking-tight text-[#171717]">
                  Pricing
                </h2>
                <p className="max-w-[65ch] text-[15px] leading-relaxed text-[#2b2a27]">
                  Welcome to The Bear Tutoring! Make sure you pay for the lessons, so below it shows how much your lessons cost.
                </p>
              </div>

              <div className="overflow-x-auto border border-[#dfd9cb] bg-[#f7f4ec]">
                <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-[#dfd9cb] bg-[#f2ede2] text-[#171717]">
                      <th scope="col" className="border-r border-[#dfd9cb] px-3.5 py-2.5 font-semibold">
                        Subject
                      </th>
                      <th scope="col" className="border-r border-[#dfd9cb] px-3 py-2.5 font-semibold whitespace-nowrap tabular-nums">
                        15 minutes
                      </th>
                      <th scope="col" className="border-r border-[#dfd9cb] px-3 py-2.5 font-semibold whitespace-nowrap tabular-nums">
                        30 minutes
                      </th>
                      <th scope="col" className="border-r border-[#dfd9cb] px-3 py-2.5 font-semibold whitespace-nowrap tabular-nums">
                        45 minutes
                      </th>
                      <th scope="col" className="border-r border-[#dfd9cb] px-3 py-2.5 font-semibold whitespace-nowrap tabular-nums">
                        60 minutes
                      </th>
                      <th scope="col" className="px-3 py-2.5 font-semibold whitespace-nowrap tabular-nums">
                        75 minutes
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-[#2b2a27]">
                    <tr className="border-b border-[#e6e1d5]">
                      <th scope="row" className="border-r border-[#dfd9cb] px-3.5 py-2.5 font-medium text-[#171717] whitespace-nowrap">
                        Maths
                      </th>
                      <td rowSpan={4} className="border-r border-[#dfd9cb] px-3 py-2.5 align-middle font-medium whitespace-nowrap tabular-nums">
                        NZ$3.5
                      </td>
                      <td rowSpan={4} className="border-r border-[#dfd9cb] px-3 py-2.5 align-middle font-medium whitespace-nowrap tabular-nums">
                        NZ$5.5
                      </td>
                      <td rowSpan={4} className="border-r border-[#dfd9cb] px-3 py-2.5 align-middle font-medium whitespace-nowrap tabular-nums">
                        NZ$7.5
                      </td>
                      <td rowSpan={4} className="border-r border-[#dfd9cb] px-3 py-2.5 align-middle font-medium whitespace-nowrap tabular-nums">
                        NZ$10.5
                      </td>
                      <td rowSpan={4} className="px-3 py-2.5 align-middle font-medium whitespace-nowrap tabular-nums">
                        NZ$12
                      </td>
                    </tr>
                    <tr className="border-b border-[#e6e1d5]">
                      <th scope="row" className="border-r border-[#dfd9cb] px-3.5 py-2.5 font-medium text-[#171717] whitespace-nowrap">
                        English
                      </th>
                    </tr>
                    <tr className="border-b border-[#e6e1d5]">
                      <th scope="row" className="border-r border-[#dfd9cb] px-3.5 py-2.5 font-medium text-[#171717] whitespace-nowrap">
                        Social Studies
                      </th>
                    </tr>
                    <tr>
                      <th scope="row" className="border-r border-[#dfd9cb] px-3.5 py-2.5 font-medium text-[#171717] whitespace-nowrap">
                        Science
                      </th>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 border-t border-[#e6e2d8] pt-7 max-w-[65ch]">
                <h3 className="text-[18px] font-semibold tracking-tight text-[#171717]">
                  Starting Your Lesson
                </h3>
                <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                  To start your lesson, please complete this form by going to this link below:
                </p>
                <a
                  href="https://docs.google.com/forms/d/1FgysJI9PcblHqmtju0fVOElqDqycm0BQ9zuIQKQnbDg/edit?pli=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block break-all text-[14px] font-medium text-[#171717] underline decoration-[#9e998e] underline-offset-4 transition-colors hover:decoration-[#171717]"
                >
                  https://docs.google.com/forms/d/1FgysJI9PcblHqmtju0fVOElqDqycm0BQ9zuIQKQnbDg/edit?pli=1
                </a>
              </div>

              <div className="space-y-4 border-t border-[#e6e2d8] pt-7">
                <h3 className="text-[18px] font-semibold tracking-tight text-[#171717]">
                  Free Websites
                </h3>

                <div className="space-y-2 max-w-[65ch]">
                  <a
                    href="https://oscar-jones-nbqy.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block break-all text-[14px] font-medium text-[#171717] underline decoration-[#9e998e] underline-offset-4 transition-colors hover:decoration-[#171717]"
                  >
                    https://oscar-jones-nbqy.netlify.app/
                  </a>
                  <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                    Read Aaron&apos;s fantastic Oscar Jones series! It is full-of-adventures!
                  </p>
                </div>

                <div className="space-y-2 pt-1 max-w-[65ch]">
                  <a
                    href="https://aistudio.google.com/apps/f6714d09-a2cb-46ff-b871-d23226da48b5?showPreview=true&showAssistant=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block break-all text-[14px] font-medium text-[#171717] underline decoration-[#9e998e] underline-offset-4 transition-colors hover:decoration-[#171717]"
                  >
                    https://aistudio.google.com/apps/f6714d09-a2cb-46ff-b871-d23226da48b5?showPreview=true&amp;showAssistant=true
                  </a>
                  <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                    Using this draft website is a fantastic way to learn English. There is Vocabulary, Grammar, Reading and Writing. (Note: Since it is a draft website, viewers must log in to a Google account (and be 18+) and do more things.)
                  </p>
                </div>
              </div>

              <div className="space-y-3 border-t border-[#e6e2d8] pt-7 max-w-[65ch]">
                <h3 className="text-[18px] font-semibold tracking-tight text-[#171717]">
                  Notes
                </h3>
                <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#2b2a27]">
                  <li>We’ve got pre-paid lessons.</li>
                  <li>
                    Some tutors will give you a discount or ask you for more money before starting the lesson, the price information above is the price that is used the most.
                  </li>
                  <li>We have non - refundable lessons if you cannot come.</li>
                  <li>
                    If your tutor is late (eg. 4 minutes), your lesson will be extended by the length of the delay. However, if that isn’t possible, you can either save the extended time and use it later or do a non-extended lesson and get 10% of the price of the lesson back.
                  </li>
                  <li>We have no change, and we are cash only.</li>
                </ul>
              </div>

              <div className="space-y-3 border-t border-[#e6e2d8] pt-7 max-w-[65ch]">
                <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                  I hope you have a good time during your lesson, and remember, this is a 1:1 lesson, so they can teach anything interesting you would like/love to learn in Maths, English, Social Studies and Science.
                </p>
                <p className="text-[15px] font-semibold text-[#171717]">
                  Brown, Paddington
                </p>
              </div>
            </div>
          ) : activeSection.id === 'maths' ? (
            <div className="max-w-[65ch] space-y-5">
              <h2 className="text-[12px] font-bold tracking-[0.12em] text-[#5c5a54]">
                MATHS.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                Maths is not just about getting the problem right, it’s about reasoning, thinking logically, learning different ways to solve problems, and solving problems creatively. Across New Zealand, most teachers teach Maths in a fast paste where you just learn the basics, with not much problem solving or making connections between ideas.
              </p>
              <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                However, we treat Maths differently. We start off with teaching the basics. Next, we start exploring different methods and trying some harder, challenging problems, including problem solving. Then, we review the things that the learners have learnt.
              </p>
              <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                This is something that the University of Auckland says is important.
              </p>
            </div>
          ) : activeSection.id === 'english' ? (
            <div className="max-w-[65ch] space-y-8">
              <div className="space-y-4">
                <h2 className="text-[12px] font-bold tracking-[0.12em] text-[#5c5a54]">
                  ENGLISH.
                </h2>
                <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                  Our Writing programme contains things that not many people mention however they’re very important. These include things such as:
                </p>
                <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#2b2a27]">
                  <li>
                    Using synonyms when you use the same word twice in your writing. This is important because this lets learners explore a wide range of vocabulary, and it makes the text more interesting
                  </li>
                  <li>Figurative Language</li>
                  <li>
                    A structured method to write introductions, main bodies, and conclusions is taught to improve your essay
                  </li>
                  <li>
                    Introducing learners’ different types of writings, such as essays, narratives, reports etc.
                  </li>
                </ul>
              </div>

              <div className="space-y-3 border-t border-[#e6e2d8] pt-7">
                <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                  Our Reading programme is unique because:
                </p>
                <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[#2b2a27]">
                  <li>Links to different subjects such as Social Studies</li>
                  <li>
                    A vocabulary, text, questions structure that will give a clear understanding of text
                  </li>
                </ul>
              </div>
            </div>
          ) : activeSection.id === 'social-studies' ? (
            <div className="max-w-[65ch] space-y-4">
              <h2 className="text-[12px] font-bold tracking-[0.12em] text-[#5c5a54]">
                SOCIAL STUDIES.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                We combine Social Studies with English, so learners read an English text, and they could write about it in their own words; paraphrase. Once the work is done, learners could display their Social Studies topic on a project board or they could create a booklet. However, a different teaching method would be reading and exploring many topics.
              </p>
            </div>
          ) : (
            <div className="max-w-[65ch] space-y-4">
              <h2 className="text-[12px] font-bold tracking-[0.12em] text-[#5c5a54]">
                SCIENCE.
              </h2>
              <p className="text-[15px] leading-relaxed text-[#2b2a27]">
                Science is taught with a lot of detail as well as other subjects.
              </p>
            </div>
          )}

          {activeSection.id === 'overview' && (
            <div className="w-full max-w-[390px] lg:sticky lg:top-8 lg:justify-self-end">
              <div className="rounded-[2px] border border-[#d4cec0] bg-[#f4f0e6] p-3.5 shadow-[0_12px_30px_-14px_rgba(23,23,23,0.16)] sm:p-4">
                <div className="overflow-hidden border border-[#dfd9cb] bg-[#fbf9f4]">
                  {!imgError ? (
                    <img
                      src="/assets/aistudio/_____2026-12-03_162321_384ea015.png"
                      alt="Illustrated countryside railway station and bookshop"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="block h-auto w-full object-cover"
                    />
                  ) : (
                    <div className="aspect-[2/3] w-full bg-[#efebe0]" />
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
