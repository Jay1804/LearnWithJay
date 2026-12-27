"""Builds public/downloads/sales_dashboard.xlsx from sales_sample.csv (formulas, not fixed values)."""
import csv
from datetime import date

from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.datavalidation import DataValidation

rows = list(csv.DictReader(open("public/downloads/sales_sample.csv", encoding="utf-8")))
wb = Workbook()
dash, data = wb.active, wb.create_sheet("Data")
dash.title = "Dashboard"
BOLD, HEAD = Font(name="Arial", bold=True), PatternFill("solid", fgColor="DBEAFE")
MONEY, COUNT = '"₹"#,##0', "#,##0"

columns = ["order_id", "order_date", "customer", "region", "product", "category", "quantity", "unit_price", "revenue", "month"]
data.append(columns)
for i, r in enumerate(rows, start=2):
    data.append([int(r["order_id"]), date.fromisoformat(r["order_date"]), r["customer"], r["region"], r["product"], r["category"],
                 int(r["quantity"]), int(r["unit_price"]), f"=G{i}*H{i}", f"=MONTH(B{i})"])
    data[f"B{i}"].number_format = "yyyy-mm-dd"
    data[f"I{i}"].number_format = MONEY
for c, w in zip("ABCDEFGHIJ", (10, 12, 12, 10, 14, 14, 10, 11, 12, 8)):
    data.column_dimensions[c].width = w
data.freeze_panes = "A2"
data.auto_filter.ref = f"A1:J{len(rows) + 1}"
n = len(rows) + 1
rng = lambda c: f"Data!${c}$2:${c}${n}"

for c, w in zip("ABCDEFGH", (3, 18, 16, 16, 20, 3, 3, 3)):
    dash.column_dimensions[c].width = w
dash["B1"] = "Sales Performance Dashboard 2024"
dash["B1"].font = Font(name="Arial", bold=True, size=18, color="1E3A8A")
dash["B3"], dash["C3"] = "Choose region:", "All"
dash["C3"].fill = PatternFill("solid", fgColor="FFF200")
dash["D3"] = "← pick from the list"
pick = DataValidation(type="list", formula1='"All,North,South,East,West"', allow_blank=False)
dash.add_data_validation(pick)
pick.add("C3")
REGION = f'{rng("D")},IF($C$3="All","*",$C$3)'

for col, (label, formula, fmt) in zip("BCDE", [
    ("Revenue", f'=SUMIFS({rng("I")},{REGION})', MONEY),
    ("Orders", f"=COUNTIFS({REGION})", COUNT),
    ("Units sold", f'=SUMIFS({rng("G")},{REGION})', COUNT),
    ("Avg order value", f"=IFERROR(B6/C6,0)", MONEY),
]):
    dash[f"{col}5"], dash[f"{col}6"] = label, formula
    dash[f"{col}5"].fill = HEAD
    dash[f"{col}6"].number_format = fmt
    dash[f"{col}6"].font = Font(name="Arial", bold=True, size=16)
    dash[f"{col}5"].alignment = dash[f"{col}6"].alignment = Alignment(horizontal="center")


def table(top, title, keys, column, criterion=lambda k: f'"{k}"'):
    dash[f"B{top}"], dash[f"C{top}"], dash[f"D{top}"] = title, "Revenue", "Orders"
    for c in "BCD":
        dash[f"{c}{top}"].fill = HEAD
    for i, (label, key) in enumerate(keys, start=top + 1):
        dash[f"B{i}"] = label
        dash[f"C{i}"] = f'=SUMIFS({rng("I")},{rng(column)},{criterion(key)},{REGION})'
        dash[f"D{i}"] = f'=COUNTIFS({rng(column)},{criterion(key)},{REGION})'
        dash[f"C{i}"].number_format = MONEY
    return top + len(keys)


months = list(zip("Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(), range(1, 13)))
blocks = [(8, "Month", months, "J", "Revenue by month"),
          (23, "Category", [(x, x) for x in sorted({r["category"] for r in rows})], "F", "Revenue by category"),
          (29, "Product", [(x, x) for x in sorted({r["product"] for r in rows})], "E", "Revenue by product")]
for anchor, (top, title, keys, column, heading) in zip(("G3", "G19", "G35"), blocks):
    end = table(top, title, keys, column, (lambda k: str(k)) if column == "J" else (lambda k: f'"{k}"'))
    chart = BarChart()
    chart.title, chart.type = heading, "col" if column == "J" else "bar"
    chart.add_data(Reference(dash, min_col=3, min_row=top, max_row=end), titles_from_data=True)
    chart.set_categories(Reference(dash, min_col=2, min_row=top + 1, max_row=end))
    chart.legend = None
    chart.roundedCorners = False
    chart.title.overlay = False
    chart.x_axis.delete = chart.y_axis.delete = False
    chart.y_axis.number_format = '"₹"#,##0'
    chart.series[0].graphicalProperties.solidFill = "2563EB"
    chart.width, chart.height = 18, 7.5
    dash.add_chart(chart, anchor)

for ws in wb:
    for row in ws.iter_rows():
        for cell in row:
            f = cell.font
            cell.font = Font(name="Arial", bold=f.bold or (ws is data and cell.row == 1), size=f.size, color=f.color)
dash.sheet_view.showGridLines = False
dash.page_setup.orientation, dash.page_setup.fitToWidth, dash.page_setup.fitToHeight = "landscape", 1, 1
dash.sheet_properties.pageSetUpPr.fitToPage = True
wb.save("public/downloads/sales_dashboard.xlsx")
