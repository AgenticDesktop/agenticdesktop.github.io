import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';

const DOCS_DIR = path.join(process.cwd(), 'content', 'docs');

export interface DocMeta {
  slug: string;
  title: string;
  description?: string;
  section?: string;
  order: number;
}

export interface DocEntry {
  meta: DocMeta;
  html: string;
  headings: Heading[];
}

export interface Heading {
  level: number;
  text: string;
  id: string;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fff]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * remark-html 不会为标题生成 id，这里统一注入 id 并同步提取 TOC
 */
function addHeadingIds(html: string): { html: string; headings: Heading[] } {
  const headings: Heading[] = [];
  const seen = new Map<string, number>();
  const out = html.replace(/<h([2-3])>([\s\S]*?)<\/h\1>/g, (match, level, inner) => {
    const text = String(inner).replace(/<[^>]*>/g, '').trim();
    let id = slugify(text) || `heading-${headings.length + 1}`;
    const count = seen.get(id) ?? 0;
    seen.set(id, count + 1);
    if (count > 0) id = `${id}-${count}`;
    headings.push({ level: Number(level), text, id });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  return { html: out, headings };
}

/**
 * 构建期读取全部 .md 文档，解析 frontmatter 并按 section → order → title 排序
 */
export function getAllDocs(): DocMeta[] {
  if (!fs.existsSync(DOCS_DIR)) return [];

  const files = fs
    .readdirSync(DOCS_DIR)
    .filter((f) => f.endsWith('.md'));

  const docs: DocMeta[] = files.map((filename) => {
    const filePath = path.join(DOCS_DIR, filename);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const { data } = matter(raw);
    const slug = filename.replace(/\.md$/, '');

    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? undefined,
      section: data.section ?? undefined,
      order: typeof data.order === 'number' ? data.order : 999,
    };
  });

  docs.sort((a, b) => {
    const sa = a.section ?? '';
    const sb = b.section ?? '';
    if (sa !== sb) return sa.localeCompare(sb);
    if (a.order !== b.order) return a.order - b.order;
    return a.title.localeCompare(b.title);
  });

  return docs;
}

/**
 * 按 section 字段分组文档（用于侧栏渲染）
 */
export function getGroupedDocs(): { section: string; items: DocMeta[] }[] {
  const docs = getAllDocs();
  const groups = new Map<string, DocMeta[]>();

  for (const doc of docs) {
    const key = doc.section ?? '';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(doc);
  }

  return Array.from(groups.entries()).map(([section, items]) => ({
    section,
    items,
  }));
}

/**
 * 读取并渲染单篇文档的 Markdown
 */
export async function getDocBySlug(slug: string): Promise<DocEntry | null> {
  const filePath = path.join(DOCS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);

  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkHtml, { sanitize: false })
    .process(content);

  const { html, headings } = addHeadingIds(String(result));

  const meta: DocMeta = {
    slug,
    title: data.title ?? slug,
    description: data.description ?? undefined,
    section: data.section ?? undefined,
    order: typeof data.order === 'number' ? data.order : 999,
  };

  return { meta, html, headings };
}

/**
 * 为所有 slug 映射生成 metadata（用于 generateStaticParams）
 */
export function getAllSlugs(): string[] {
  if (!fs.existsSync(DOCS_DIR)) return [];
  return fs
    .readdirSync(DOCS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''));
}
