# Uday | Data Analytics Portfolio

A portfolio of four hands-on, Excel-based analytics case studies. Each workbook contains editable input records, calculations, a summary, and a native Excel chart. The website presents the same results as the workbooks.

**About:** Final-year B.Tech CSE (AI & ML) student focused on Excel, data cleaning, reporting and business analytics. Open to small part-time freelance projects and entry-level opportunities.

## Featured case studies

| Project | Business question | Sample dataset | Workbook |
| --- | --- | ---: | --- |
| Retail Sales Dashboard | How does revenue change month to month? | 120 orders | [Download Excel](projects/retail-sales.xlsx) |
| Customer Data Cleaning | Which customer records are ready for reporting? | 70 records | [Download Excel](projects/data-cleaning.xlsx) |
| Employee Payroll & Attendance | What is monthly net payroll and attendance? | 48 employees | [Download Excel](projects/employee-analysis.xlsx) |
| Inventory & Stock Analysis | Which products need replenishment review? | 40 SKUs | [Download Excel](projects/inventory-analysis.xlsx) |

All four datasets are synthetic practice data, not client records. These case studies illustrate analysis methods rather than real-world client outcomes.

## Dashboard previews

### Retail Sales Dashboard
[![Retail sales Excel dashboard](screenshots/retail-sales-summary.jpg)](screenshots/retail-sales-summary.jpg?raw=true)

[Inspect source rows](screenshots/retail-sales-data.png?raw=true) · [Download workbook](projects/retail-sales.xlsx?raw=true)

### Customer Data Cleaning
[![Customer data quality dashboard](screenshots/data-cleaning-summary.jpg)](screenshots/data-cleaning-summary.jpg?raw=true)

[Inspect source rows](screenshots/data-cleaning-data.png?raw=true) · [Download workbook](projects/data-cleaning.xlsx?raw=true)

### Employee Payroll & Attendance
[![Employee analytics dashboard](screenshots/employee-analysis-summary.jpg)](screenshots/employee-analysis-summary.jpg?raw=true)

[Inspect source rows](screenshots/employee-analysis-data.png?raw=true) · [Download workbook](projects/employee-analysis.xlsx?raw=true)

### Inventory & Stock Analysis
[![Stock analysis dashboard](screenshots/inventory-analysis-summary.jpg)](screenshots/inventory-analysis-summary.jpg?raw=true)

[Inspect source rows](screenshots/inventory-analysis-data.png?raw=true) · [Download workbook](projects/inventory-analysis.xlsx?raw=true)

## Skills demonstrated

- Excel calculations: SUM, COUNTIF, SUMIFS, IF and IFERROR
- Text cleaning: TRIM, PROPER and LOWER
- Sales KPIs, payroll calculations, inventory reconciliation and data-quality checks
- Formula-backed reporting, clear business recommendations and native Excel charts
- HTML, CSS and JavaScript for the portfolio presentation

## Run the portfolio

Download or clone the repository, then open `index.html` in Edge or Chrome. No server, API key or dependency installation is required.

## Deploy on Render

Create a **Static Site** from this GitHub repository, select the main branch and use:

- Build command: `echo "Static portfolio"`
- Publish directory: `.`

Once published, test the public page and each workbook download. The site also includes a contact link.

## Project structure

- `index.html`, `style.css`, `app.js` — responsive website and project case studies
- `projects-data.js`, `projects.json` — sample project results
- `projects/` — four Excel workbooks
- `screenshots/` — workbook summary previews

To update portfolio results after modifying a workbook, recalculate the Excel sheets and update the corresponding project data in both data files.
