import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  Lightbulb,
  MessageSquare,
  Sparkles,
  Target,
  UserCheck,
} from 'lucide-react';
import type {
  SolvedCaseStudy,
  SolvedCaseTable,
  SolvedCaseDialogueTurn,
} from './solvedCaseStudiesData';

interface SolvedCaseStudyViewProps {
  caseStudy: SolvedCaseStudy;
  onBack: () => void;
  onApplyClick?: () => void;
}

function getControllabilityBadgeClass(value: string): string {
  const lower = value.toLowerCase();
  if (lower === 'controllable') {
    return 'bg-[#D1FAE5] text-[#065F46] border-[#111111]';
  }
  if (lower.includes('influenceable')) {
    return 'bg-[#FFF3A7] text-[#111111] border-[#111111]';
  }
  if (lower.includes('uncontrollable')) {
    return 'bg-[#FEE2E2] text-[#991B1B] border-[#111111]';
  }
  return '';
}

function ResponsiveCaseTable({ table }: { table: SolvedCaseTable }) {
  const captionId = `caption-${table.id}`;
  const labelVars = table.headers.reduce<Record<string, string>>((acc, header, idx) => {
    acc[`--label-${idx + 1}`] = JSON.stringify(header);
    return acc;
  }, {});

  return (
    <div
      tabIndex={0}
      role="region"
      aria-labelledby={captionId}
      className="case-table-wrapper my-5 border-[3px] border-[#111111] shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] bg-white focus:outline-2 focus:outline-[#188ab2]"
    >
      <table className="case-responsive-table w-full text-left text-xs sm:text-sm font-bold text-[#111111]" style={labelVars as React.CSSProperties}>
        <caption id={captionId} className="sr-only">
          {table.caption}
        </caption>
        <thead className="bg-[#FFF3A7] border-b-[3px] border-[#111111] font-black uppercase text-[11px] sm:text-xs tracking-wider">
          <tr>
            {table.headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="p-3 border-r-2 border-b-[3px] border-[#111111] last:border-r-0 bg-[#FFF3A7]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIdx) => {
            const isTotalRow = row[0]?.toLowerCase() === 'total';
            return (
              <tr
                key={rowIdx}
                className={isTotalRow ? 'bg-[#F8FAFC] font-black' : 'hover:bg-[#FFF3A7]/20 transition-colors'}
              >
                {row.map((cell, colIdx) => {
                  if (colIdx === 0) {
                    return (
                      <th
                        key={colIdx}
                        scope="row"
                        className="p-3 border-r-2 border-b-2 border-[#111111] font-black text-left align-top bg-white"
                      >
                        {cell}
                      </th>
                    );
                  }
                  const badgeClass =
                    table.id === 'stage-4-controllability' && colIdx === 2
                      ? getControllabilityBadgeClass(cell)
                      : '';
                  return (
                    <td
                      key={colIdx}
                      className="p-3 border-r-2 border-b-2 border-[#111111] last:border-r-0 font-semibold align-top"
                    >
                      {badgeClass ? (
                        <span className={`inline-block border-2 px-2 py-0.5 text-[11px] font-black uppercase ${badgeClass}`}>
                          {cell}
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function DialogueTurnCard({ turn }: { turn: SolvedCaseDialogueTurn }) {
  const isInterviewer = turn.speaker === 'INTERVIEWER';

  return (
    <div
      className={`border-[3px] border-[#111111] p-4 sm:p-5 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] ${
        isInterviewer ? 'bg-[#FFFDF2]' : 'bg-white'
      }`}
    >
      <div className="flex items-center gap-2 mb-2.5">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 border-2 border-[#111111] text-[10px] font-black uppercase tracking-wider shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)] ${
            isInterviewer ? 'bg-[#FFF3A7] text-[#111111]' : 'bg-[#0f6f8f] text-white'
          }`}
        >
          {isInterviewer ? <MessageSquare className="h-3 w-3" /> : <UserCheck className="h-3 w-3" />}
          <span>{turn.speaker}</span>
        </span>
      </div>

      <div className="space-y-2.5 text-sm font-semibold text-[#111111] leading-relaxed">
        {turn.paragraphs?.map((para, idx) => (
          <p key={idx} className={isInterviewer ? 'font-extrabold text-[#111111]' : 'font-semibold text-slate-800'}>
            {para}
          </p>
        ))}

        {turn.numbered && turn.numbered.length > 0 && (
          <ol className="list-decimal pl-5 space-y-1.5 font-semibold text-slate-800">
            {turn.numbered.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ol>
        )}

        {turn.bullets && turn.bullets.length > 0 && (
          <ul className="list-disc pl-5 space-y-1.5 font-semibold text-slate-800">
            {turn.bullets.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        )}

        {turn.closingNote && (
          <p className="font-bold text-[#111111] bg-[#F8FAFC] border-l-4 border-[#188ab2] pl-3 py-1.5">
            {turn.closingNote}
          </p>
        )}
      </div>
    </div>
  );
}

export function SolvedCaseStudyView({ caseStudy, onBack, onApplyClick }: SolvedCaseStudyViewProps) {
  const [openQuizItems, setOpenQuizItems] = useState<Record<number, boolean>>({});
  const allQuizOpen =
    caseStudy.testYourself.items.length > 0 &&
    caseStudy.testYourself.items.every((item) => Boolean(openQuizItems[item.number]));

  const toggleAllQuiz = () => {
    const nextValue = !allQuizOpen;
    const updated: Record<number, boolean> = {};
    caseStudy.testYourself.items.forEach((item) => {
      updated[item.number] = nextValue;
    });
    setOpenQuizItems(updated);
  };

  return (
    <article className="pt-28 sm:pt-36 pb-16 sm:pb-24 bg-[#FFFFFF]" itemScope itemType="https://schema.org/Article">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 sm:gap-2 text-xs font-bold text-slate-500 mb-6 select-none flex-wrap">
          <Link to="/" className="hover:text-[#111111]">Home</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link to="/resources?tab=case-studies" onClick={onBack} className="hover:text-[#111111]">
            Resources
          </Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link to="/resources?tab=case-studies" onClick={onBack} className="hover:text-[#111111]">
            Solved Case Studies
          </Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="text-[#111111] truncate max-w-[180px] sm:max-w-xs">{caseStudy.title}</span>
        </nav>

        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[#0f6f8f] font-extrabold hover:underline underline-offset-4 decoration-2 mb-6 cursor-pointer text-sm"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Solved Case Studies
        </button>

        {/* Meta Tags + Title Header */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="bg-[#FFF3A7] text-[#111111] border-2 border-[#111111] px-3 py-1 font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] select-none">
            {caseStudy.category}
          </span>
          <span className="bg-[#D1FAE5] text-[#065F46] border-2 border-[#111111] px-3 py-1 font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] select-none">
            Solved Case Study
          </span>
          <span className="bg-[#E0F2FE] text-[#0369A1] border-2 border-[#111111] px-3 py-1 font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] select-none">
            {caseStudy.stagesCount} Stages · {caseStudy.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#111111] leading-tight mb-3">
          {caseStudy.title}
        </h1>
        <p className="text-base sm:text-lg font-extrabold text-slate-700 max-w-3xl mb-4">
          {caseStudy.subtitle}
        </p>
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono font-bold text-slate-600 mb-8">
          {caseStudy.metaPills.map((pill, idx) => (
            <React.Fragment key={pill}>
              {idx > 0 && <span aria-hidden="true">|</span>}
              <span>{pill}</span>
            </React.Fragment>
          ))}
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Column: Full Case Walkthrough */}
          <div className="lg:col-span-2 space-y-8 text-left">
            {/* THE CASE Brief */}
            <section
              id="the-case"
              aria-labelledby="the-case-heading"
              className="border-[3px] border-[#111111] bg-[#F8FAFC] p-5 sm:p-7 shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] space-y-5"
            >
              <div className="inline-block bg-[#FFF3A7] border-2 border-[#111111] px-3 py-1 font-black text-xs uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] rotate-[-1deg]">
                The Case
              </div>

              <h2 id="the-case-heading" className="text-xl sm:text-2xl font-black text-[#111111]">
                {caseStudy.caseBrief.headline}
              </h2>

              <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                {caseStudy.caseBrief.context}
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                <div className="bg-white border-2 border-[#111111] p-4 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)]">
                  <div className="text-[11px] font-black uppercase tracking-wider text-[#0f6f8f] mb-1">
                    Your role
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#111111] leading-snug">
                    {caseStudy.caseBrief.role}
                  </p>
                </div>
                <div className="bg-white border-2 border-[#111111] p-4 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)]">
                  <div className="text-[11px] font-black uppercase tracking-wider text-[#0f6f8f] mb-1">
                    Your mandate
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#111111] leading-snug">
                    {caseStudy.caseBrief.mandate}
                  </p>
                </div>
              </div>

              <div className="bg-[#FFF3A7] border-2 border-[#111111] p-4 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] text-xs sm:text-sm font-bold text-[#111111]">
                <span className="font-black uppercase mr-1.5">Product RCA asks:</span>
                <span>{caseStudy.caseBrief.coreQuestion}</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-white border-2 border-[#111111] p-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#111111] mb-2">
                    What the interviewer tests (1/2)
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-xs font-bold text-slate-700">
                    {caseStudy.caseBrief.testedCol1.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white border-2 border-[#111111] p-4">
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#111111] mb-2">
                    What the interviewer tests (2/2)
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-xs font-bold text-slate-700">
                    {caseStudy.caseBrief.testedCol2.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 11 Stages */}
            {caseStudy.stages.map((stage) => (
              <section
                key={stage.anchorId}
                id={stage.anchorId}
                aria-labelledby={`${stage.anchorId}-heading`}
                className="border-[3px] border-[#111111] bg-white shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] overflow-hidden"
              >
                <div className="bg-[#111111] text-white px-5 py-3.5 flex items-center justify-between gap-3 border-b-[3px] border-[#111111]">
                  <h2
                    id={`${stage.anchorId}-heading`}
                    className="text-sm sm:text-base font-black uppercase tracking-wider flex items-center gap-2.5"
                  >
                    <span className="bg-[#FFF3A7] text-[#111111] px-2 py-0.5 text-xs font-black border border-[#111111]">
                      STAGE {stage.number}
                    </span>
                    <span>{stage.title}</span>
                  </h2>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  {stage.turns.map((turn, idx) => (
                    <DialogueTurnCard key={idx} turn={turn} />
                  ))}

                  {/* Stage 2 Issue Tree */}
                  {stage.issueTree && (
                    <div className="space-y-4 pt-2">
                      <h3 className="text-sm sm:text-base font-black uppercase tracking-wide text-[#111111]">
                        {stage.issueTree.title}
                      </h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="border-[3px] border-[#111111] bg-[#E0F2FE]/50 p-4 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)]">
                          <h4 className="font-black text-xs uppercase tracking-wider text-[#111111] mb-3 pb-2 border-b-2 border-[#111111]">
                            {stage.issueTree.leftColumn.heading}
                          </h4>
                          <ul className="space-y-2 text-xs font-bold text-[#111111]">
                            {stage.issueTree.leftColumn.items.map((item) => (
                              <li key={item} className="leading-snug">{item}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="border-[3px] border-[#111111] bg-[#EDE9FE]/50 p-4 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)]">
                          <h4 className="font-black text-xs uppercase tracking-wider text-[#111111] mb-3 pb-2 border-b-2 border-[#111111]">
                            {stage.issueTree.rightColumn.heading}
                          </h4>
                          <ul className="space-y-2 text-xs font-bold text-[#111111]">
                            {stage.issueTree.rightColumn.items.map((item) => (
                              <li key={item} className="leading-snug">{item}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="bg-[#FFF3A7] border-[3px] border-[#111111] p-4 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] space-y-2 text-xs sm:text-sm">
                        <p className="font-bold text-[#111111]">
                          <span className="font-black uppercase mr-1">Cross-cutting cuts:</span>
                          {stage.issueTree.crossCuttingCuts}
                        </p>
                        <p className="font-extrabold text-[#111111]">
                          <span className="font-black uppercase mr-1">Your line:</span>
                          {stage.issueTree.keyLine}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Stage Tables */}
                  {stage.tables?.map((table) => (
                    <ResponsiveCaseTable key={table.id} table={table} />
                  ))}

                  {/* Stage 8 Impact vs Effort Matrix */}
                  {stage.matrix && (
                    <div className="space-y-3 pt-2">
                      <div className="grid sm:grid-cols-2 gap-4">
                        {stage.matrix.quadrants.map((q) => {
                          const bgClass =
                            q.tone === 'quick-win'
                              ? 'bg-[#D1FAE5]'
                              : q.tone === 'strategic'
                              ? 'bg-[#E0F2FE]'
                              : q.tone === 'low-priority'
                              ? 'bg-[#FFF3A7]/60'
                              : 'bg-[#FEE2E2]/70';
                          return (
                            <div
                              key={q.title}
                              className={`border-[3px] border-[#111111] p-4 shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] ${bgClass}`}
                            >
                              <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b-2 border-[#111111]">
                                <h3 className="font-black text-sm text-[#111111] uppercase">{q.title}</h3>
                                <span className="text-[11px] font-extrabold italic text-slate-700">{q.subtitle}</span>
                              </div>
                              <ul className="list-disc pl-4 space-y-1.5 text-xs font-bold text-[#111111]">
                                {q.items.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-xs font-extrabold italic text-slate-600">
                        * {stage.matrix.footnote}
                      </p>
                    </div>
                  )}

                  {/* Stage 9 Experiment Cards */}
                  {stage.experiments && (
                    <div className="space-y-4 pt-2">
                      {stage.experiments.map((exp) => (
                        <div
                          key={exp.number}
                          className="border-[3px] border-[#111111] bg-[#F8FAFC] shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] overflow-hidden"
                        >
                          <div className="bg-[#FFF3A7] border-b-[3px] border-[#111111] px-4 py-2.5 flex items-center gap-2">
                            <span className="bg-[#111111] text-[#FFF3A7] px-2 py-0.5 text-xs font-black">
                              {exp.number}
                            </span>
                            <h3 className="font-black text-sm sm:text-base text-[#111111]">
                              {exp.title}
                            </h3>
                          </div>
                          <div className="divide-y-2 divide-[#111111]/15">
                            {exp.fields.map((field) => (
                              <div key={field.label} className="grid sm:grid-cols-[170px_1fr] gap-1 sm:gap-4 p-3 sm:px-4 text-xs sm:text-sm">
                                <div className="font-black text-[#111111]">{field.label}</div>
                                <div className="font-semibold text-slate-800">{field.value}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Stage 11 Five-Minute Leadership Pitch */}
                  {stage.pitch && (
                    <div className="border-[3px] border-[#111111] bg-[#F8FAFC] p-5 shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] space-y-4">
                      <div className="inline-flex items-center gap-1.5 bg-[#0f6f8f] text-white border-2 border-[#111111] px-2.5 py-0.5 text-[10px] font-black uppercase">
                        <UserCheck className="h-3 w-3" />
                        <span>YOU · 5-Minute Executive Pitch</span>
                      </div>
                      <p className="text-sm font-extrabold text-[#111111]">{stage.pitch.intro}</p>
                      <div className="bg-white border-2 border-[#111111] p-4 space-y-1">
                        <div className="text-xs font-black uppercase text-[#0f6f8f]">What I found</div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                          {stage.pitch.whatIFound}
                        </p>
                      </div>
                      <div className="bg-white border-2 border-[#111111] p-4 space-y-2">
                        <div className="text-xs font-black uppercase text-[#0f6f8f]">What I recommend</div>
                        <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-800">
                          {stage.pitch.recommendations.map((rec) => (
                            <li key={rec.title}>
                              <strong className="font-black text-[#111111]">{rec.title}</strong> {rec.detail}
                            </li>
                          ))}
                        </ol>
                      </div>
                      <div className="bg-white border-2 border-[#111111] p-4 space-y-1">
                        <div className="text-xs font-black uppercase text-[#0f6f8f]">How we&apos;ll measure it</div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-800">{stage.pitch.howWellMeasure}</p>
                      </div>
                      <div className="bg-[#FFF3A7] border-2 border-[#111111] p-3.5 text-xs sm:text-sm font-black text-[#111111]">
                        The shift: {stage.pitch.theShift}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            ))}

            {/* Reusable 8-Step Framework */}
            <section
              id="reusable-framework"
              aria-labelledby="framework-heading"
              className="border-[3px] border-[#111111] bg-[#FFFDF2] p-5 sm:p-7 shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] space-y-5"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-[#FFF3A7] border-2 border-[#111111] flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                  <Compass className="h-4 w-4 text-[#111111]" />
                </div>
                <h2 id="framework-heading" className="text-lg sm:text-xl font-black uppercase text-[#111111]">
                  {caseStudy.reusableFramework.title}
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                {caseStudy.reusableFramework.steps.map((step) => (
                  <div
                    key={step.number}
                    className="bg-white border-2 border-[#111111] p-4 shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] flex items-start gap-3"
                  >
                    <span className="bg-[#111111] text-[#FFF3A7] px-2 py-0.5 text-xs font-black shrink-0">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-black text-sm text-[#111111] mb-0.5">{step.title}</h3>
                      <p className="text-xs font-semibold text-slate-700 leading-snug">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Test Yourself Interactive Accordion */}
            <section
              id="test-yourself"
              aria-labelledby="test-yourself-heading"
              className="border-[3px] border-[#111111] bg-white p-5 sm:p-7 shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-[#E0F2FE] border-2 border-[#111111] flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(17,17,17,1)]">
                    <Target className="h-4 w-4 text-[#111111]" />
                  </div>
                  <h2 id="test-yourself-heading" className="text-lg sm:text-xl font-black uppercase text-[#111111]">
                    {caseStudy.testYourself.title}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-expanded={allQuizOpen}
                  onClick={toggleAllQuiz}
                  className="px-3 py-1.5 bg-[#FFF3A7] hover:bg-[#FACC15] border-2 border-[#111111] font-black text-xs uppercase shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] cursor-pointer transition-all"
                >
                  {allQuizOpen ? 'Hide all answers' : 'Reveal all answers'}
                </button>
              </div>

              <div className="space-y-3">
                {caseStudy.testYourself.items.map((item) => {
                  const isOpen = Boolean(openQuizItems[item.number]);
                  return (
                    <details
                      key={item.number}
                      open={isOpen}
                      onToggle={(e) => {
                        const openState = (e.currentTarget as HTMLDetailsElement).open;
                        setOpenQuizItems((prev) => ({ ...prev, [item.number]: openState }));
                      }}
                      className="case-quiz-details border-2 border-[#111111] bg-[#F8FAFC] shadow-[3px_3px_0px_0px_rgba(17,17,17,1)]"
                    >
                      <summary className="case-quiz-summary p-4 font-extrabold text-sm text-[#111111] cursor-pointer hover:bg-[#FFF3A7]/40 transition-colors">
                        <span className="bg-[#111111] text-white px-2 py-0.5 text-[11px] font-black shrink-0 mr-1.5">
                          Q{item.number}
                        </span>
                        <span>{item.question}</span>
                      </summary>
                      <div className="px-4 pb-4 pt-2 border-t-2 border-[#111111]/15 bg-white space-y-2 text-xs sm:text-sm">
                        <p className="font-bold text-[#065F46] bg-[#D1FAE5]/60 border border-[#111111] p-2.5">
                          <span className="font-black uppercase mr-1">Best answer:</span>
                          {item.bestAnswer}
                        </p>
                        <p className="font-semibold text-slate-700">
                          <span className="font-black uppercase text-[#111111] mr-1">Why:</span>
                          {item.why}
                        </p>
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>

            {/* Debrief Question */}
            <section
              id="debrief"
              aria-labelledby="debrief-heading"
              className="border-[3px] border-[#111111] bg-[#FFF3A7] p-5 sm:p-7 shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] space-y-3"
            >
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-[#111111]" />
                <h2 id="debrief-heading" className="text-base sm:text-lg font-black uppercase text-[#111111]">
                  Debrief Question
                </h2>
              </div>
              <p className="text-sm sm:text-base font-extrabold italic text-[#111111] leading-relaxed">
                {caseStudy.debriefQuestion}
              </p>
              <p className="text-xs font-bold text-slate-800 pt-2 border-t-2 border-[#111111]/20">
                {caseStudy.footerNote}
              </p>
            </section>
          </div>

          {/* Right Column: Sticky Navigation & Simulator Link */}
          <aside className="space-y-6 lg:sticky lg:top-32 text-left">
            <div className="bg-white border-[3px] border-[#111111] p-5 sm:p-6 shadow-[6px_6px_0px_0px_rgba(17,17,17,1)] space-y-5">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-[#FFF3A7] border-2 border-[#111111] flex items-center justify-center shadow-[1.5px_1.5px_0px_0px_rgba(17,17,17,1)]">
                  <BookOpen className="h-4 w-4 text-[#111111]" />
                </div>
                <h3 className="font-black text-sm uppercase tracking-wider text-[#111111]">
                  Case Navigation
                </h3>
              </div>

              <ul className="space-y-1.5 text-xs font-extrabold">
                <li>
                  <a href="#the-case" className="block px-2.5 py-1.5 hover:bg-[#FFF3A7] border border-transparent hover:border-[#111111] transition-colors">
                    The Case Brief
                  </a>
                </li>
                {caseStudy.stages.map((stage) => (
                  <li key={stage.anchorId}>
                    <a
                      href={`#${stage.anchorId}`}
                      className="block px-2.5 py-1 text-slate-700 hover:text-[#111111] hover:bg-[#FFF3A7] border border-transparent hover:border-[#111111] transition-colors truncate"
                    >
                      Stage {stage.number}: {stage.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#reusable-framework" className="block px-2.5 py-1.5 hover:bg-[#FFF3A7] border border-transparent hover:border-[#111111] transition-colors">
                    8-Step Product RCA Framework
                  </a>
                </li>
                <li>
                  <a href="#test-yourself" className="block px-2.5 py-1.5 hover:bg-[#FFF3A7] border border-transparent hover:border-[#111111] transition-colors">
                    Test Yourself ({caseStudy.testYourself.items.length} Qs)
                  </a>
                </li>
                <li>
                  <a href="#debrief" className="block px-2.5 py-1.5 hover:bg-[#FFF3A7] border border-transparent hover:border-[#111111] transition-colors">
                    Debrief Question
                  </a>
                </li>
              </ul>

              {caseStudy.simulatorPath && (
                <div className="pt-4 border-t-2 border-[#111111]/15 space-y-2.5">
                  <div className="text-[11px] font-black uppercase tracking-wider text-[#0f6f8f]">
                    Interactive Practice
                  </div>
                  <Link
                    to={caseStudy.simulatorPath}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFF3A7] hover:bg-[#FACC15] text-[#111111] border-[3px] border-[#111111] font-black text-xs uppercase shadow-[3px_3px_0px_0px_rgba(17,17,17,1)] transition-all"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Try Live Case Simulator</span>
                  </Link>
                </div>
              )}

              {onApplyClick && (
                <div className="pt-4 border-t-2 border-[#111111]/15 space-y-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-black uppercase text-slate-600">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0f6f8f]" />
                    <span>Want mentor feedback on your RCA?</span>
                  </div>
                  <button
                    type="button"
                    onClick={onApplyClick}
                    className="w-full py-3 bg-[#0f6f8f] hover:bg-[#188ab2] text-white border-[3px] border-[#111111] font-black text-xs uppercase shadow-[4px_4px_0px_0px_rgba(17,17,17,1)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(17,17,17,1)] transition-all cursor-pointer"
                  >
                    Apply to PM-X ➜
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}

export default SolvedCaseStudyView;
