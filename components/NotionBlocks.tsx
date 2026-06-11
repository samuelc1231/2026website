import type { RichTextItemResponse } from "@notionhq/client/build/src/api-endpoints";
import type { ReactNode } from "react";
import type { RenderableBlock } from "@/lib/notion";

function RichText({ text }: { text: RichTextItemResponse[] }) {
  return (
    <>
      {text.map((item, index) => {
        let content: ReactNode = item.plain_text;

        if (item.annotations.code) content = <code>{content}</code>;
        if (item.annotations.bold) content = <strong>{content}</strong>;
        if (item.annotations.italic) content = <em>{content}</em>;
        if (item.annotations.strikethrough) content = <s>{content}</s>;
        if (item.href) content = <a href={item.href}>{content}</a>;

        return <span key={`${item.plain_text}-${index}`}>{content}</span>;
      })}
    </>
  );
}

function BlockChildren({ block }: { block: RenderableBlock }) {
  if (!block.children?.length) return null;
  return <div className="notion-children">{renderBlocks(block.children)}</div>;
}

function renderStandaloneBlock(block: RenderableBlock) {
  switch (block.type) {
    case "paragraph":
      return (
        <>
          <p>
            <RichText text={block.paragraph.rich_text} />
          </p>
          <BlockChildren block={block} />
        </>
      );
    case "heading_1":
      return (
        <h1>
          <RichText text={block.heading_1.rich_text} />
        </h1>
      );
    case "heading_2":
      return (
        <h2>
          <RichText text={block.heading_2.rich_text} />
        </h2>
      );
    case "heading_3":
      return (
        <h3>
          <RichText text={block.heading_3.rich_text} />
        </h3>
      );
    case "quote":
      return (
        <blockquote>
          <RichText text={block.quote.rich_text} />
          <BlockChildren block={block} />
        </blockquote>
      );
    case "divider":
      return <hr />;
    case "image": {
      const image = block.image;
      const src = image.type === "external" ? image.external.url : image.file.url;
      const caption = image.caption.length ? image.caption.map((item) => item.plain_text).join("") : "";

      return (
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={caption || ""} src={src} />
          {caption ? (
            <figcaption>
              <RichText text={image.caption} />
            </figcaption>
          ) : null}
        </figure>
      );
    }
    case "code":
      return (
        <pre>
          <code>{block.code.rich_text.map((item) => item.plain_text).join("")}</code>
        </pre>
      );
    default:
      return null;
  }
}

function renderList(blocks: RenderableBlock[], ordered: boolean) {
  const Tag = ordered ? "ol" : "ul";

  return (
    <Tag>
      {blocks.map((block) => {
        const richText =
          block.type === "numbered_list_item"
            ? block.numbered_list_item.rich_text
            : block.type === "bulleted_list_item"
              ? block.bulleted_list_item.rich_text
              : [];

        return (
          <li key={block.id}>
            <RichText text={richText} />
            <BlockChildren block={block} />
          </li>
        );
      })}
    </Tag>
  );
}

function renderBlocks(blocks: RenderableBlock[]) {
  const rendered: ReactNode[] = [];

  for (let index = 0; index < blocks.length; index += 1) {
    const block = blocks[index];

    if (block.type === "bulleted_list_item" || block.type === "numbered_list_item") {
      const type = block.type;
      const group: RenderableBlock[] = [block];

      while (blocks[index + 1]?.type === type) {
        group.push(blocks[index + 1]);
        index += 1;
      }

      rendered.push(
        <div key={block.id}>{renderList(group, type === "numbered_list_item")}</div>
      );
      continue;
    }

    const element = renderStandaloneBlock(block);
    if (element) rendered.push(<div key={block.id}>{element}</div>);
  }

  return rendered;
}

export function NotionBlocks({ blocks }: { blocks: RenderableBlock[] }) {
  return <>{renderBlocks(blocks)}</>;
}
