// Minimal RFC 4180 CSV helpers for the mapping manifest (all_services.csv).

export const MAPPING_COLUMNS = ['stackql_resource_name', 'stackql_method_name', 'stackql_verb', 'stackql_object_key'];

export function rowKey(row) {
  return `${row.filename}::${row.path}::${row.verb}`;
}

// Records may span lines: a quoted field can hold a newline (provider-utils
// `analyze` quotes multi-line operation descriptions), so parse the whole
// text character by character instead of splitting on newlines first.
function parseRecords(text) {
  const records = [];
  let row = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cur += '"'; i++; } else { quoted = false; }
      } else {
        cur += ch;
      }
    } else if (ch === '"') {
      quoted = true;
    } else if (ch === ',') {
      row.push(cur);
      cur = '';
    } else if (ch === '\n') {
      row.push(cur);
      records.push(row);
      row = [];
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.length > 0 || row.length > 0) { row.push(cur); records.push(row); }
  return records.filter((r) => !(r.length === 1 && r[0] === ''));
}

export function parseCsv(text) {
  const records = parseRecords(text.replace(/\r\n/g, '\n'));
  if (records.length === 0) return { header: [], rows: [] };
  const header = records[0];
  const rows = records.slice(1).map((cells) => {
    const row = {};
    header.forEach((h, i) => { row[h] = cells[i] ?? ''; });
    return row;
  });
  return { header, rows };
}

function formatCell(v) {
  const s = v == null ? '' : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function formatCsv(header, rows) {
  const lines = [header.map(formatCell).join(',')];
  for (const r of rows) lines.push(header.map((h) => formatCell(r[h])).join(','));
  return lines.join('\n') + '\n';
}
