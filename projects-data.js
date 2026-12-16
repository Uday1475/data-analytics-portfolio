window.portfolioProjects = [
  {
    "id": "retail-sales",
    "title": "Retail Sales Dashboard",
    "category": "Sales analytics",
    "description": "Track six months of sales performance and identify revenue trends by month.",
    "skills": [
      "Excel formulas",
      "SUMIFS",
      "KPI reporting"
    ],
    "metrics": [
      [
        "Revenue",
        "₹5,06,690"
      ],
      [
        "Orders",
        "120"
      ],
      [
        "Units sold",
        "477"
      ]
    ],
    "series": [
      [
        "Jan",
        80660
      ],
      [
        "Feb",
        79640
      ],
      [
        "Mar",
        88950
      ],
      [
        "Apr",
        85220
      ],
      [
        "May",
        87580
      ],
      [
        "Jun",
        84640
      ]
    ],
    "unit": "INR",
    "visual": "line",
    "insight": "Mar has the highest revenue in the sample. Review its category and city mix before planning promotions.",
    "method": "Calculated line revenue from unit price and quantity, then summarized sales using SUMIFS. The workbook retains transaction-level inputs and a formula-backed monthly dashboard."
  },
  {
    "id": "data-cleaning",
    "title": "Customer Data Cleaning",
    "category": "Data quality",
    "description": "Standardize inconsistent records and flag duplicates and missing fields before reporting.",
    "skills": [
      "TRIM",
      "PROPER",
      "LOWER",
      "COUNTIF",
      "IF"
    ],
    "metrics": [
      [
        "Raw records",
        "70"
      ],
      [
        "Duplicate rows",
        "6"
      ],
      [
        "Ready rows",
        "51"
      ]
    ],
    "series": [
      [
        "Duplicate",
        6
      ],
      [
        "Missing fields",
        13
      ],
      [
        "Ready",
        51
      ]
    ],
    "unit": "rows",
    "visual": "bar",
    "insight": "6 repeated IDs and 13 first-occurrence records with missing fields need review before import.",
    "method": "Used TRIM, PROPER and LOWER to standardize text, then flagged repeated customer IDs after their first occurrence and missing names or cities. No unknown customer details were invented."
  },
  {
    "id": "employee-analysis",
    "title": "Employee Payroll & Attendance",
    "category": "People analytics",
    "description": "Calculate payroll and attendance metrics for a fictional workforce.",
    "skills": [
      "SUM",
      "SUMIFS",
      "IFERROR",
      "Percentage calculations"
    ],
    "metrics": [
      [
        "Employees",
        "48"
      ],
      [
        "Net payroll",
        "₹14,77,800"
      ],
      [
        "Attendance",
        "92.0%"
      ]
    ],
    "series": [
      [
        "Sales",
        372000
      ],
      [
        "Operations",
        357800
      ],
      [
        "Support",
        336600
      ],
      [
        "Admin",
        411400
      ]
    ],
    "unit": "INR",
    "visual": "bar",
    "insight": "Attendance is 92.0% overall. Compare team-level absence patterns before making staffing decisions.",
    "method": "Calculated net pay from basic salary, allowance and deductions; used days present divided by scheduled days to report attendance; aggregated net payroll by department."
  },
  {
    "id": "inventory-analysis",
    "title": "Inventory & Stock Analysis",
    "category": "Operations analytics",
    "description": "Monitor product availability, stock value and reorder priorities.",
    "skills": [
      "IF",
      "COUNTIF",
      "SUMIFS",
      "Stock reconciliation"
    ],
    "metrics": [
      [
        "SKUs",
        "40"
      ],
      [
        "Stock value",
        "₹2,74,153"
      ],
      [
        "Reorder alerts",
        "18"
      ]
    ],
    "series": [
      [
        "Electronics",
        53420
      ],
      [
        "Home",
        79551
      ],
      [
        "Fashion",
        80402
      ],
      [
        "Grocery",
        60780
      ]
    ],
    "unit": "INR",
    "visual": "bar",
    "insight": "18 SKUs meet or fall below their reorder levels. Prioritize those products for replenishment review.",
    "method": "Reconciled opening quantity plus receipts minus sales to calculate closing stock. Valued stock at unit cost and flagged each SKU at or below its reorder level."
  }
];
