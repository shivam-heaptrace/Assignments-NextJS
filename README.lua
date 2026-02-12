Assignment 12: Streaming Product Pages

Instructions:

- Pre-render product detail pages using generateStaticParams
- Implement streaming for slow-loading sections with Suspense
- Use dynamicParams for fallback routes
- Apply server-only logic for sensitive data access

Submission Criteria:

- GitHub repository
- Screenshots showcasing streaming behvior
- Folder structure demonstrating dynamic routing

================================================================================
ctrl + k ctrl + o
ctrl + shift + p => open folder
ctrl + shift + p => transform to
================================================================================
export async function generateStaticParams() {
    return [{ id: "1" }, { id: "2" }, { id: "3" }];
}
================================================================================
npm i server-only
import "server-only"

================================================================================
export const dynamicParams = false;