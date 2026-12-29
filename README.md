# SKU Audit

Find the rows that need a second look before updating Shopify stock from a supplier spreadsheet. The program runs locally with Node.js 20 or later and has no package dependencies.

## Try it

    node test.cjs
    node compare.cjs sample-supplier.txt sample-store.txt

The four example supplier rows produce three review items. Line 2 has a space and a case difference. Line 3 preserves the distinction between 0012 and 12. Line 4 matches both Bag and BAG, so the checker declines to pick a winner.

## Check your own columns

Copy each SKU column into a separate UTF-8 text file, one identifier per line, no header. Keep those files outside the repository. Pass the supplier file first and the store file second. The JSON report lists candidate line numbers and warnings without printing your SKUs. Blank lines keep their original line numbers. Review repeated supplier rows, long numbers and possible scientific notation even when matched exactly.

Limits per list are 100 lines and 100,000 characters. This small tool does not edit files or connect to Shopify. It cannot identify a variant from a missing identifier. Check the original export before changing stock.

[Use the browser version with side-by-side results](https://yun-suan-zhang-nas.pages.dev/csv-checker?utm_source=github&utm_medium=referral&utm_campaign=sku_audit)

I maintain the free checker and sell CatalogGuard, a separate offline CSV comparison tool. This project was built with AI assistance. Independent of Shopify.
