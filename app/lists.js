// The printable parts list (PDF) and the checklist (Excel).
// groups: [{ color, parts: [{ name, qty }] }]
import { makeZip } from "./zip.js";

const capital = (s) => s[0].toUpperCase() + s.slice(1);
const pieces = (parts) => parts.reduce((s, p) => s + p.qty, 0);
const plural = (n) => `${n} part${n === 1 ? "" : "s"}`;

// ---------- PDF ----------
const PAGE = { w: 595, h: 842, margin: 48, bottom: 60 }; // A4, in points
const ROW = 17, QTY_X = 440, BOX_X = 510;
const SWATCH = { primary: "0.17 0.17 0.18", accent: "0.77 0.13 0.16", clear: "1 1 1" };

// PDF text in the standard Latin encoding, with special characters escaped.
const pdfText = (s) => "(" + [...s].map((c) => {
  const n = c.codePointAt(0);
  if (n > 255) return "?";
  return n > 126 || "()\\".includes(c) ? "\\" + n.toString(8).padStart(3, "0") : c;
}).join("") + ")";

export function makePdf({ title, date, settings, groups }) {
  const pages = [];
  let out, y;
  const text = (x, size, s, { bold = false, gray = 0.1 } = {}) =>
    out.push(`BT /${bold ? "B" : "R"} ${size} Tf ${gray} g ${x} ${y} Td ${pdfText(s)} Tj ET`);
  const line = (gray) => out.push(`${gray} G 0.5 w ${PAGE.margin} ${y - 5} m ${PAGE.w - PAGE.margin} ${y - 5} l S`);
  const newPage = () => { pages.push(out = []); y = PAGE.h - PAGE.margin - 12; };
  const room = (height) => y - height >= PAGE.bottom;
  const heading = (group, more) => {
    out.push(`${SWATCH[group.color]} rg 0.4 G 0.7 w ${PAGE.margin} ${y - 1} 10 10 re B`);
    text(PAGE.margin + 16, 13, capital(group.color) + (more ? " (continued)" : ` - ${plural(pieces(group.parts))}`), { bold: true });
    y -= 20;
    text(PAGE.margin, 9, "Part", { gray: 0.4 });
    text(QTY_X, 9, "Quantity", { gray: 0.4 });
    text(BOX_X, 9, "Printed", { gray: 0.4 });
    line(0.5);
    y -= ROW;
  };

  newPage();
  text(PAGE.margin, 20, title, { bold: true });
  y -= 18;
  text(PAGE.margin, 10, `${plural(pieces(groups.flatMap((g) => g.parts)))} to print - ${date}`, { gray: 0.4 });
  y -= 26;
  const half = Math.ceil(settings.length / 2), top = y;
  settings.forEach(([label, value], i) => {
    y = top - (i % half) * 13;
    const x = PAGE.margin + (i < half ? 0 : 255);
    text(x, 8.5, label, { gray: 0.4 });
    text(x + 125, 8.5, value);
  });
  y = top - half * 13 - 16;

  for (const group of groups) {
    if (!room(20 + ROW * 4)) newPage();
    heading(group);
    for (const part of group.parts) {
      if (!room(ROW)) { newPage(); heading(group, true); }
      text(PAGE.margin, 10, part.name);
      text(QTY_X, 10, String(part.qty));
      out.push(`0.3 G 0.8 w ${BOX_X + 8} ${y - 2} 10 10 re S`);
      line(0.88);
      y -= ROW;
    }
    y -= 14;
  }
  pages.forEach((page, i) => {
    out = page; y = 32;
    text(PAGE.margin, 8, "Voron Printed Parts Planner", { gray: 0.5 });
    text(PAGE.w - PAGE.margin - 50, 8, `Page ${i + 1} of ${pages.length}`, { gray: 0.5 });
  });

  const objects = [
    "<</Type/Catalog/Pages 2 0 R>>",
    `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => `${6 + i * 2} 0 R`).join(" ")}]>>`,
    "<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>",
    "<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>",
    `<</Title ${pdfText(title)}/Creator(Voron Printed Parts Planner)>>`,
    ...pages.flatMap((page, i) => {
      const content = page.join("\n");
      return [
        `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${PAGE.w} ${PAGE.h}]/Resources<</Font<</R 3 0 R/B 4 0 R>>>>/Contents ${7 + i * 2} 0 R>>`,
        `<</Length ${content.length}>>\nstream\n${content}\nendstream`,
      ];
    }),
  ];
  // Everything is plain ASCII, so string positions are byte positions.
  let pdf = "%PDF-1.4\n";
  const offsets = objects.map((body, i) => {
    const at = pdf.length;
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
    return at;
  });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
    + offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")
    + `trailer\n<</Size ${objects.length + 1}/Root 1 0 R/Info 5 0 R>>\nstartxref\n${xref}\n%%EOF\n`;
  return pdf;
}

// ---------- Excel ----------
const XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
const MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
const OFFICE = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const PACKAGE = "http://schemas.openxmlformats.org/package/2006";
const xml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// Styles by position: 0 text, 1 header, 2 centered number, 3 check box, 4 centered header.
const STYLES = `${XML}<styleSheet xmlns="${MAIN}">
<fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><sz val="14"/><name val="Segoe UI Symbol"/></font></fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF2B2B2E"/></patternFill></fill></fills>
<borders count="2"><border/><border><left/><right/><top/><bottom style="thin"><color rgb="FFD9D9D9"/></bottom></border></borders>
<cellStyleXfs count="1"><xf/></cellStyleXfs>
<cellXfs count="5"><xf borderId="1" applyBorder="1"/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/><xf borderId="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf><xf fontId="2" borderId="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf><xf fontId="1" fillId="2" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center"/></xf></cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
<dxfs count="1"><dxf><fill><patternFill patternType="solid"><bgColor rgb="FFDDF2DD"/></patternFill></fill></dxf></dxfs>
</styleSheet>`;

function sheet({ parts }) {
  const cell = (ref, style, s) => `<c r="${ref}" s="${style}" t="inlineStr"><is><t>${xml(s)}</t></is></c>`;
  const last = parts.length + 1;
  return `${XML}<worksheet xmlns="${MAIN}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
<cols><col min="1" max="1" width="52" customWidth="1"/><col min="2" max="3" width="12" customWidth="1"/></cols>
<sheetData><row r="1">${cell("A1", 1, "Part name")}${cell("B1", 4, "Quantity")}${cell("C1", 4, "Printed")}</row>
${parts.map((p, i) => `<row r="${i + 2}">${cell(`A${i + 2}`, 0, p.name)}<c r="B${i + 2}" s="2"><v>${p.qty}</v></c>${cell(`C${i + 2}`, 3, "\u2610")}</row>`).join("\n")}
</sheetData>
<autoFilter ref="A1:C${last}"/>
<conditionalFormatting sqref="A2:C${last}"><cfRule type="expression" dxfId="0" priority="1"><formula>$C2="\u2611"</formula></cfRule></conditionalFormatting>
<dataValidations count="1"><dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="C2:C${last}"><formula1>"\u2610,\u2611"</formula1></dataValidation></dataValidations>
<pageSetup paperSize="9" fitToHeight="0"/></worksheet>`;
}

export function makeXlsx(groups) {
  const each = (f) => groups.map((g, i) => f(g, i + 1)).join("");
  const files = {
    "[Content_Types].xml": `${XML}<Types xmlns="${PACKAGE}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${each((_, n) => `<Override PartName="/xl/worksheets/sheet${n}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`)}</Types>`,
    "_rels/.rels": `${XML}<Relationships xmlns="${PACKAGE}/relationships"><Relationship Id="rId1" Type="${OFFICE}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    "xl/workbook.xml": `${XML}<workbook xmlns="${MAIN}" xmlns:r="${OFFICE}"><sheets>${each((g, n) => `<sheet name="${capital(g.color)}" sheetId="${n}" r:id="rId${n}"/>`)}</sheets><definedNames>${each((g, n) => `<definedName name="_xlnm._FilterDatabase" localSheetId="${n - 1}" hidden="1">${capital(g.color)}!$A$1:$C$${g.parts.length + 1}</definedName>`)}${each((g, n) => `<definedName name="_xlnm.Print_Titles" localSheetId="${n - 1}">${capital(g.color)}!$1:$1</definedName>`)}</definedNames></workbook>`,
    "xl/_rels/workbook.xml.rels": `${XML}<Relationships xmlns="${PACKAGE}/relationships">${each((_, n) => `<Relationship Id="rId${n}" Type="${OFFICE}/worksheet" Target="worksheets/sheet${n}.xml"/>`)}<Relationship Id="rId${groups.length + 1}" Type="${OFFICE}/styles" Target="styles.xml"/></Relationships>`,
    "xl/styles.xml": STYLES,
  };
  groups.forEach((g, i) => { files[`xl/worksheets/sheet${i + 1}.xml`] = sheet(g); });
  return makeZip(Object.entries(files).map(([name, s]) => ({ name, chunks: [s] })));
}
