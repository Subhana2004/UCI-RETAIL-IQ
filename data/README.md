# Retail IQ — Dataset

Source: Chen, D. (2015). Online Retail [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5BW33
License: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
Download: https://archive.ics.uci.edu/static/public/352/online+retail.zip

Verified against the supplied original workbook:
- ZIP SHA-256: f5385cbb54bbebf7196389109c6b0621faab0c304e3702548165e71c84aede8b
- Workbook SHA-256: 43465a06f2ccf7c8b5bd2892bc7defb52f97487934fe93b16ae4c3936424676d
- 541,909 rows, 38 countries, 4,070 stock codes, 2010-12-01 through 2011-12-09.
- 135,080 missing customer IDs; 5,268 exact duplicate rows (retained as recorded); 2,517 non-sale/non-return rows excluded from monetary analytics.
- Gross recorded sales £10,666,684.544; negative-quantity positive-price adjustments £896,812.49; net £9,769,872.054.
- 19,960 distinct purchase invoices; 4,338 identified purchasing customers.

Raw data remains unchanged. Derived data groups by date, country and stock code and by date, country, invoice and customer. Sales are positive quantity/price with non-C invoice; return adjustments are negative quantity with positive price. This is a historical transaction dataset, not profit or current performance. Missing customer IDs excluded only from identified-customer metrics. No fabricated data.
