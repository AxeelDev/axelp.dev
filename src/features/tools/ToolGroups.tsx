import { Fragment } from "react";
import { Section } from "@/components/Section";
import type { Tool, ToolGroupWithTools } from "@/features/content/types";

type Props = { groups: ToolGroupWithTools[]; empty: string };
const filled = (groups: ToolGroupWithTools[]) => groups.filter((group) => group.tools.length);
const ToolName = ({ tool }: { tool: Tool }) => tool.url ? <a href={tool.url} target="_blank" rel="noreferrer">{tool.name}</a> : <>{tool.name}</>;

// The home page: names only, one line per group.
export function ToolSummary({ groups, empty }: Props) {
  const visible = filled(groups);
  if (!visible.length) return <p className="empty-note">{empty}</p>;
  return <dl className="tool-summary">{visible.map((group) => <div key={group.id}><dt>{group.label}</dt><dd>{group.tools.map((tool, i) => <Fragment key={tool.id}>{i > 0 && ", "}<ToolName tool={tool} /></Fragment>)}</dd></div>)}</dl>;
}

// The tools page: every group is a section, with logos and notes.
export function ToolGroups({ groups, empty }: Props) {
  const visible = filled(groups);
  if (!visible.length) return <p className="empty-note">{empty}</p>;
  return <>{visible.map((group) => <Section id={`group-${group.id}`} title={group.label} className="tool-section" key={group.id}>
    {group.description && <p className="tool-description">{group.description}</p>}
    <ul className="tool-list">{group.tools.map((tool) => {
      const icon = tool.icon_url || (tool.icon_slug ? `/icons/${tool.icon_slug}.svg` : null);
      return <li key={tool.id}><span className="tool-icon" aria-hidden="true">{icon ? <img src={icon} alt="" loading="lazy" width={17} height={17} /> : <span>{tool.name.slice(0, 1)}</span>}</span><div><ToolName tool={tool} />{tool.notes && <p>{tool.notes}</p>}</div></li>;
    })}</ul>
  </Section>)}</>;
}
