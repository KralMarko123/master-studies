/** Split the authoring format into sections, preserving paragraph breaks. */
export function parseScript(source) {
  const sections = [];
  let current;
  for (const line of source.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const heading = /^## \[([a-z0-9]+(?:-[a-z0-9]+)*)\]\s+(.+?)\s*$/.exec(line);
    if (heading) {
      current = { id: heading[1], title: heading[2], lines: [] };
      sections.push(current);
    } else if (/^##\s/.test(line)) {
      throw new Error('Section headings must use "## [section-id] Title"');
    } else if (current) {
      current.lines.push(line);
    } else if (line.trim()) {
      throw new Error('Start the script with a section heading');
    }
  }
  return sections.map(({ id, title, lines }) => ({ id, title, body: lines.join('\n').trim() }));
}
