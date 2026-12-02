import type { ReactNode } from 'react';

/** A short label and a colon at the start of a list item, such as "Languages:". */
const labelPattern = /^([^:.]{1,48}):\s+(.+)$/;

function Item({ text }: { text: string }) {
  const match = labelPattern.exec(text);
  return match ? (
    <li>
      <strong>{match[1]}:</strong> {match[2]}
    </li>
  ) : (
    <li>{text}</li>
  );
}

/**
 * Text from the content file: each line is a paragraph, and lines starting with "• " form a list.
 * A list item that starts with a short label and a colon shows the label in bold.
 */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let items: { key: number; text: string }[] = [];
  const endList = () => {
    if (items.length === 0) return;
    parts.push(
      <ul key={`list-${items[0]?.key}`}>
        {items.map((item) => (
          <Item key={item.key} text={item.text} />
        ))}
      </ul>,
    );
    items = [];
  };
  text.split('\n').forEach((line, index) => {
    const item = /^\s*•\s*(.*)$/.exec(line);
    if (item) {
      items.push({ key: index, text: item[1] ?? '' });
      return;
    }
    endList();
    if (line.trim()) parts.push(<p key={index}>{line}</p>);
  });
  endList();
  return <div className="rich-text">{parts}</div>;
}
