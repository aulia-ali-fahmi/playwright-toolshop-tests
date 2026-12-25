# Bug Report 02

- **Title:** Contact form rejects non-empty `.txt` attachments with "File should be empty." error
- **Page / URL:** `https://practicesoftwaretesting.com/contact`
- **Severity:** **Medium** — Users are blocked from attaching any `.txt` file containing actual text (e.g., logs or descriptions), rendering the Attachment feature unusable for real support requests.

## Steps to Reproduce
1. Open `https://practicesoftwaretesting.com` and navigate to the **Contact** page.
2. Scroll to the **Attachment** field (helper text reads: `Only files with the txt extension are allowed, and files must be 0kb.`).
3. Upload a plain `.txt` file containing text (e.g., `testtoolshop.txt` with 3 characters / 3 bytes).

## Expected Result
The form should allow non-empty `.txt` files up to a reasonable maximum file size (e.g., 1–2 MB) so users can share relevant details with support.

## Actual Result
The form rejects the file and displays a red validation error: **`File should be empty.`**

## Screenshot
![Contact form rejects non-empty txt attachment](./bug-02.png)