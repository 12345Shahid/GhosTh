# GhosTh - The Paranormal Rental Service

GhosTh is a premier platform connecting the living with the distinctively deceased. Built with **Next.js 16**, this application offers a unique marketplace for paranormal companionship, haunting services, and spectral entertainment, while demonstrating advanced Next.js routing and server logic.

## 🎯 Purpose
To showcase Next.js 16 App Router mechanics, specifically focusing on Edge Middleware for temporal access control, Server Actions for form submissions, Parallel Routes for modals, and strict TypeScript integration.

## 📸 Architecture & Workflow

```mermaid
flowchart TD
    subgraph Client [Next.js Frontend]
        UI["Ghost Listings (page.tsx)"]
        Modal["Parallel Route Ghost Profile"]
        Form["BookingForm Component"]
    end
    
    subgraph Edge [Next.js Middleware]
        MW["Time-Based Access Control"]
    end
    
    subgraph Server [Next.js Server Actions]
        Action["koroBook()"]
    end
    
    subgraph Data [Mock Database]
        DB["ghosts.ts (Static Model)"]
    end
    
    UI -->|"Navigate to Ghost"| Modal
    Modal -->|"Read"| DB
    Modal -->|"Submit Booking"| Form
    Form -->|"HTTP Request"| MW
    MW -->|"Is 12AM-3AM?"| Action
    Action -->|"Validate Request"| Form
```

## ✨ Features

- **Haunted Hours Middleware**: Advanced Edge Middleware (`middleware.ts`) that strictly restricts access to the booking flow. Users can only book a ghost during the "Witching Hours" (12:00 AM - 3:00 AM).
- **Server Actions for Bookings**: Utilizes React Server Actions (`koroBook`) to handle form data securely on the server without needing dedicated API routes.
- **Parallel Routes**: Implements Next.js parallel routes (`@modal`) to seamlessly overlay ghost profiles without losing background state.
- **Ghost Discovery Database**: Browse a curated, strongly-typed static database of professional phantoms (`bhuts`), complete with inverted death dates and spectral specialties.

> [!NOTE]
> *Code Style Note: You may occasionally notice unconventional or non-English variable naming conventions (e.g., `koroBook`, `Bhut`, `mrituTarikh`) throughout my repositories. This is an intentional stylistic experiment—a personal signature that adds a layer of character to the underlying robust logic.*

## ⚙️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules
- **Routing**: Parallel Routes & Intercepting Routes

## 🚀 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/12345Shahid/GhosTh.git
    cd GhosTh
    ```
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the haunting server**:
    ```bash
    npm run dev
    ```
4.  **Enter the realm**:
    Open [http://localhost:3000](http://localhost:3000) to view the listings. (Remember: Booking is only allowed between Midnight and 3 AM).

## 📜 License

This project is licensed under the MIT License.
