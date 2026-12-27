# Recalculates the workbook in Excel, checks for formula errors and exports a picture of the dashboard.
param([string]$Book, [string]$Png)
$xl = New-Object -ComObject Excel.Application
$xl.Visible = $false; $xl.DisplayAlerts = $false
try {
  $wb = $xl.Workbooks.Open($Book)
  $xl.CalculateFull()
  $ws = $wb.Worksheets.Item("Dashboard")
  $errors = 0
  foreach ($s in $wb.Worksheets) { foreach ($c in $s.UsedRange.Cells) { if ($c.Text -like "#*") { $errors++ } } }
  "errors=$errors"
  "All: revenue=$($ws.Range('B6').Value2) orders=$($ws.Range('C6').Value2) units=$($ws.Range('D6').Value2)"
  $ws.Range('C3').Value2 = "North"; $xl.CalculateFull()
  "North: revenue=$($ws.Range('B6').Value2) orders=$($ws.Range('C6').Value2) units=$($ws.Range('D6').Value2)"
  $ws.Range('C3').Value2 = "All"; $xl.CalculateFull()
  $area = $ws.Range('A1:T50')
  $area.CopyPicture(1, 2)
  $co = $ws.ChartObjects().Add(0, 0, $area.Width, $area.Height)
  $co.Activate(); $co.Chart.Paste(); [void]$co.Chart.Export($Png); $co.Delete()
  $ws.Activate(); $ws.Range('C3').Select()
  $wb.Save(); $wb.Close($false)
} finally { $xl.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl) }
