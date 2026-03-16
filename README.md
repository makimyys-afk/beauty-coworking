# Beauty Coworking

This is a web application designed to streamline the management of workspace bookings within a beauty coworking environment. It provides a comprehensive solution for both clients and administrators, offering features such as a workspace catalog, a booking system with QR codes, and financial transaction management.

## Features

*   **Workspace Catalog:** Browse and filter available workspaces.
*   **Booking System with QR Codes:** Efficiently manage bookings and provide QR codes for easy access.
*   **Financial System:** Handle automatic transactions and financial reporting.
*   **User Review Page:** Allow users to leave and view reviews for workspaces.
*   **Admin Panel for SQL Logs:** Monitor and manage database activities.
*   **Automatic Authentication (Mock Mode):** Simplified authentication for development and testing purposes.

## Tech Stack

The project leverages a modern and robust technology stack to ensure performance, scalability, and a rich user experience:

*   **Frontend:** React 19, TypeScript, Tailwind CSS 4, Vite
*   **Backend:** Express 4, tRPC 11
*   **Database:** Drizzle ORM, MySQL/TiDB
*   **Package Manager:** pnpm

## Installation & Setup

To get the Beauty Coworking application up and running on your local machine, follow these steps:

1.  **Install Dependencies:**

    ```bash
    pnpm install
    ```

2.  **Database Configuration:**

    Set up your database by creating a `.env` file in the project root. This file should contain your `DATABASE_URL` and any other necessary environment variables. Refer to `DEPLOYMENT_GUIDE.md` for detailed instructions.

3.  **Apply Database Schema:**

    ```bash
    pnpm db:push
    ```

4.  **Populate with Test Data (Optional):**

    To fill the database with sample data for development or testing, run the following scripts:

    ```bash
    node seed-db.mjs
    node seed-user-data.mjs
    node recreate-reviews.mjs
    ```

## Usage

After completing the installation and setup, you can start the development server:

```bash
pnpm dev
```

The application will then be accessible in your web browser at `http://localhost:3000`.

## License

This project is licensed under the MIT License.