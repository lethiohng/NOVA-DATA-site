"use client";

import { useState } from "react";
import Link from "next/link";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import RichBlock from "@/components/RichBlock";
import { renderRichHtml, stripHtml } from "@/lib/rich";
import LockedNotice from "@/components/LockedNotice";
import { useAccess } from "@/lib/use-access";
import type { Article, Category, Topic } from "@/lib/content";
import { useLang, useT } from "@/lib/i18n";
import { Badge, CodeBlock, Section } from "@/components/ui";
import TopicDoneButton from "@/components/TopicDoneButton";
import { TOPIC_GROUPS } from "@/lib/tool-group";

const labels = {
  vi: {
    overview: "Overview – Giới thiệu",
    objectives: "Learning Objectives – Mục tiêu học",
    explanation: "Explanation – Giải thích",
    example: "Practical Example – Ví dụ thực tế",
    formula: "Code / Formula – SQL hoặc công thức",
    exercise: "Exercise – Bài tập",
    answer: "Đáp án",
    showAnswer: "Xem đáp án",
    hideAnswer: "Ẩn đáp án",
    related: "Related Topics – Chủ đề liên quan",
  },
  en: {
    overview: "Overview",
    objectives: "Learning Objectives",
    explanation: "Explanation",
    example: "Practical Example",
    formula: "Code / Formula",
    exercise: "Exercise",
    answer: "Answer key",
    showAnswer: "Show answer",
    hideAnswer: "Hide answer",
    related: "Related Topics",
  },
};

/** Đoạn văn: xuống dòng theo ký tự xuống dòng và trước mỗi mục đánh số (1), (2), ... Dòng dạng ![mô tả](đường dẫn) hiện thành ảnh. */
function Paragraphs({ text, className = "leading-relaxed" }: { text: string; className?: string }) {
  // Nội dung cũ là văn bản thuần: tách các mục đánh số (1), (2)... thành đoạn riêng như trước.
  const body = /<[a-z]/i.test(text) ? text : text.replace(/\s+(?=\(\d+\)\s)/g, "\n");
  return <RichBlock text={body} className={className} />;
}

export default function ArticleView({ article, category, relatedPublished }: { article: Article; category: Category; relatedPublished: string[] }) {
  const { lang } = useLang();
  const t = useT();

  const L = labels[lang];
  const [showAnswer, setShowAnswer] = useState(false);
  const access = useAccess();

  // Sidebar chia theo nhóm (src/lib/tool-group.ts). Mỗi bài chỉ hiện ở nhóm đầu tiên chứa nó.
  const groupsHere = TOPIC_GROUPS.filter((g) => g.categorySlug === category.slug);
  const placed = new Set<string>();
  const sidebarGroups = groupsHere
    .map((g) => {
      const topics = g.topicSlugs
        .filter((s) => !placed.has(s))
        .map((s) => category.topics.find((tp) => tp.slug === s))
        .filter((tp): tp is Topic => Boolean(tp));
      topics.forEach((tp) => placed.add(tp.slug));
      return { key: g.slug, title: t(g.title), topics };
    })
    .filter((g) => g.topics.length);
  const rest = category.topics.filter((tp) => !placed.has(tp.slug));
  if (groupsHere.length && rest.length) sidebarGroups.push({ key: "other", title: lang === "vi" ? "Khác" : "Other", topics: rest });

  const renderTopic = (tp: Topic) => {
    const current = tp.slug === article.slug;
    const published = tp.status === "published";
    const base = `-ml-px block truncate border-l-2 py-1 pl-4 pr-2 text-sm transition ${
      current ? "border-sky-600 font-semibold text-sky-700 dark:text-sky-300" : "border-transparent text-slate-600 dark:text-slate-400"
    }`;
    return (
      <li key={tp.slug}>
        {published ? (
          <Link
            href={`/learn/${category.slug}/${tp.slug}`}
            aria-current={current ? "page" : undefined}
            className={`${base} hover:border-sky-500 hover:text-sky-700 dark:hover:text-sky-300`}
          >
            {t(tp.title)}
          </Link>
        ) : (
          <span className={`${base} opacity-50`}>{t(tp.title)}</span>
        )}
      </li>
    );
  };

  // Bài chưa được admin mở miễn phí chỉ dành cho Pro hoặc người đã mua.
  if (access.ready && access.isLocked("article", article.slug)) {
    return (
      <div className="max-w-3xl">
        <p className="text-sm">
          <Link href={`/learn/${category.slug}`} className="text-slate-500 hover:text-sky-600">
            ← {t(category.title)}
          </Link>
        </p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl dark:text-white">{t(article.title)}</h1>
        <div className="mt-6">
          <LockedNotice />
        </div>
      </div>
    );
  }

  return (
    <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-8">
      {/* Danh sách chủ đề trong danh mục, bên trái, giống trang SQL Basic */}
      <aside className="hidden lg:sticky lg:top-24 lg:block lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
        <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-500">{lang === "vi" ? "Danh sách bài học" : "Lessons"}</p>
        <nav aria-label={lang === "vi" ? "Danh sách bài học" : "Lessons"}>
          {groupsHere.length ? (
            sidebarGroups.map((g) => (
              <details key={g.key} open={g.topics.some((tp) => tp.slug === article.slug)} className="mb-3">
                <summary className="mb-1 cursor-pointer px-3 text-sm font-semibold text-slate-800 dark:text-slate-200">{g.title}</summary>
                <ul className="space-y-0.5 border-l border-slate-200 dark:border-slate-800">{g.topics.map(renderTopic)}</ul>
              </details>
            ))
          ) : (
            <ul className="space-y-0.5 border-l border-slate-200 dark:border-slate-800">{category.topics.map(renderTopic)}</ul>
          )}
        </nav>
      </aside>

    <article className="min-w-0 max-w-3xl">
      <nav className="mb-4 text-sm text-slate-500">
        <Link href="/learn" className="hover:text-sky-600">Learn</Link> / <Link href={`/learn/${category.slug}`} className="hover:text-sky-600">{t(category.title)}</Link>
      </nav>
      <div className="mb-3 flex gap-2">
        <Badge tone="sky">{article.difficulty}</Badge>
      </div>
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{t(article.title)}</h1>
      <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">{stripHtml(t(article.summary))}</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {article.thumbnail && !article.youtube && <img src={article.thumbnail} alt="" className="mt-8 w-full rounded-2xl border border-slate-200 object-cover shadow-sm dark:border-slate-800" />}

      <YouTubeEmbed url={article.youtube} title={t(article.title)} />

      <div className="mt-8 space-y-10">
        <Section title={L.overview}>
          <Paragraphs text={t(article.overview)} />
        </Section>

        <Section title={L.objectives}>
          <ul className="list-disc space-y-1 pl-6">
            {article.objectives.map((o) => (
              <li key={o.vi} dangerouslySetInnerHTML={{ __html: renderRichHtml(t(o)) }} />
            ))}
          </ul>
        </Section>

        <Section title={L.explanation}>
          <Paragraphs text={t(article.explanation)} />
        </Section>

        {article.extraSections?.map((s) => (
          <Section key={s.title.vi} title={t(s.title)}>
            <Paragraphs text={t(s.body)} />
          </Section>
        ))}

        <Section title={L.example}>
          <Paragraphs text={t(article.practicalExample)} />
        </Section>

        <Section title={L.formula}>
          <div className="space-y-4">
            {article.formula.map((f) => (
              <div key={f.label}>
                <p className="mb-2 text-sm font-medium text-slate-500">{f.label}</p>
                <CodeBlock code={f.code} />
              </div>
            ))}
          </div>
        </Section>

        <Section title={L.exercise}>
          <div className="rounded-lg border border-sky-200 bg-sky-50 p-4 dark:border-sky-900 dark:bg-sky-950/40">
            <Paragraphs text={t(article.exercise)} />
          </div>
          {article.answer && (
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowAnswer((v) => !v)}
                aria-expanded={showAnswer}
                className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium hover:border-sky-500 dark:border-slate-700"
              >
                {showAnswer ? L.hideAnswer : L.showAnswer}
              </button>
              {showAnswer && (
                <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
                  <p className="mb-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">{L.answer}</p>
                  <Paragraphs text={t(article.answer)} />
                </div>
              )}
            </div>
          )}
        </Section>

        <TopicDoneButton slug={article.slug} />

        <Section title={L.related}>
          <div className="flex flex-wrap gap-2">
            {article.relatedTopics.map((topic) => {
              const chip = "rounded-full border border-slate-300 px-3 py-1 text-sm dark:border-slate-700";
              return relatedPublished.includes(topic) ? (
                <Link key={topic} href={`/learn/${category.slug}/${topic}`} className={`${chip} hover:border-sky-500`}>
                  {topic}
                </Link>
              ) : (
                <span key={topic} className={`${chip} text-slate-500`}>
                  {topic}
                </span>
              );
            })}
          </div>
        </Section>
      </div>
    </article>
    </div>
  );
}
