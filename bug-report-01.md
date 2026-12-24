# Bug Report 01

- **Title:** Whitespace-only input bypasses required field validation on the Contact form
- **Page / URL:** `https://practicesoftwaretesting.com/contact`
- **Severity:** **Medium** — Users can bypass required field checks with a single space, which risks allowing blank/meaningless submissions or confusing validation behavior.

## Steps to Reproduce
1. Open `https://practicesoftwaretesting.com` and navigate to the **Contact** page.
2. Enter a single space (`" "`) into the **First name** field while leaving **Last name** (and other required fields) completely empty.
3. Click the **Send** button.

## Expected Result
Leading/trailing whitespace should be trimmed before validation. Entering only a space in a required field should still display the validation error (`First name is required`), matching the behavior of an empty field.

## Actual Result
Validation errors appear for empty fields (e.g., `Last name is required`), but the validation error for **First name** disappears even though it only contains a single space (`" "`). The same bypass behavior occurs on other required Contact fields when filled with spaces only.

## Screenshot
![Whitespace bypasses required validation on Contact form](./bug-01.png)