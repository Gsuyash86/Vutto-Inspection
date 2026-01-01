# Bike Inspection & Refurb Flow System

A full-stack application for managing bike inspections, defects, and refurbishment decisions.

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18
- **Backend**: Node.js (ES Modules), Express.js
- **Database**: MongoDB with Mongoose

## Project Structure

```
Vutto/
├── backend/              # Node.js/Express backend
│   ├── src/
│   │   ├── models/      # Mongoose models
│   │   ├── controllers/ # Request handlers
│   │   ├── services/    # Business logic
│   │   ├── routes/      # Express routes
│   │   ├── config/      # Configuration
│   │   └── server.js    # Entry point
│   └── package.json
├── frontend/            # Next.js frontend
│   ├── app/             # Next.js App Router pages
│   ├── components/      # React components
│   ├── lib/             # API client utilities
│   └── package.json
└── README.md
```

## Data Model

### Core Entities

1. **Bike**
   - `_id`: Unique identifier
   - `make`: Bike manufacturer
   - `model`: Bike model
   - `year`: Manufacturing year
   - `purchasePrice`: Purchase price
   - `status`: pending | inspected | purchased | rejected
   - `createdAt`, `updatedAt`: Timestamps

2. **Inspection**
   - `_id`: Unique identifier
   - `bikeId`: Reference to Bike
   - `status`: draft | submitted
   - `totalRefurbCost`: Sum of all defect costs
   - `decision`: BUY | REJECT (null until submitted)
   - `summary`: Auto-generated inspection summary
   - `submittedAt`: Submission timestamp
   - `createdAt`, `updatedAt`: Timestamps

3. **InspectionPoint**
   - `_id`: Unique identifier
   - `inspectionId`: Reference to Inspection
   - `category`: Predefined or custom category
   - `name`: Point name/description
   - `status`: pass | fail
   - `notes`: Additional notes
   - `order`: Display order
   - `createdAt`, `updatedAt`: Timestamps

4. **Defect**
   - `_id`: Unique identifier
   - `inspectionPointId`: Reference to InspectionPoint
   - `type`: Defect type (e.g., "Scratch", "Rust")
   - `severity`: minor | major | critical
   - `description`: Detailed description
   - `refurbCost`: Cost to fix this defect
   - `createdAt`, `updatedAt`: Timestamps

5. **Media**
   - `_id`: Unique identifier
   - `inspectionPointId`: Reference to InspectionPoint
   - `type`: image | video
   - `url`: Media URL/path (mock in this implementation)
   - `createdAt`, `updatedAt`: Timestamps

### Relationships

```
Bike (1) ──< (many) Inspection
Inspection (1) ──< (many) InspectionPoint
InspectionPoint (1) ──< (many) Defect
InspectionPoint (1) ──< (many) Media
```

## Setup Instructions

### Prerequisites

- Node.js (latest LTS version)
- MongoDB (running locally or connection string)

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file:
   ```bash
   PORT=3001
   MONGODB_URI=mongodb://localhost:27017/bike-inspection
   MAX_REFURB_COST_THRESHOLD=500
   ```

4. Start MongoDB (if running locally):
   ```bash
   mongod
   ```

5. Start the backend server:
   ```bash
   npm start
   # or for development with auto-reload:
   npm run dev
   ```

   Server will run on `http://localhost:3001`

6. Access Swagger API Documentation:
   - Open your browser and navigate to `http://localhost:3001/api-docs`
   - This provides interactive API documentation where you can test all endpoints

7. (Optional) Seed sample data:
   ```bash
   npm run seed
   ```

   This will create a sample bike with a completed inspection.

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env.local` file (optional, defaults to localhost:3001):
   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:3001/api
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:3000`

## API Documentation

Interactive API documentation is available via Swagger UI at:
- **URL**: `http://localhost:3001/api-docs`
- **Features**:
  - View all available endpoints
  - See request/response schemas
  - Test endpoints directly from the browser
  - View example requests and responses

## API Endpoints

### Bikes

- `POST /api/bikes` - Create a new bike
- `GET /api/bikes` - Get all bikes
- `GET /api/bikes/:id` - Get bike by ID with inspections

### Inspections

- `POST /api/inspections` - Create a new inspection
- `GET /api/inspections/:id` - Get inspection by ID with full details
- `POST /api/inspections/:id/points` - Add inspection point
- `PUT /api/inspections/:id/points/:pointId` - Update inspection point
- `POST /api/inspections/:id/submit` - Submit inspection (calculate cost, decision)

### Inspection Points

- `POST /api/inspections/points/:pointId/defects` - Add defect to point
- `POST /api/inspections/points/:pointId/media` - Add media to point

## Key Design Decisions

### 1. Modular Service Layer

Business logic is separated into service modules (`inspectionService`, `decisionService`) for:
- **Testability**: Services can be unit tested independently
- **Reusability**: Logic can be reused across different controllers
- **Maintainability**: Clear separation of concerns

### 2. Flexible Inspection Points

Support for both predefined categories (Frame, Wheels, Brakes, etc.) and custom categories:
- **Extensibility**: Easy to add new inspection categories
- **Flexibility**: Users can create custom inspection points as needed
- **Consistency**: Predefined categories ensure standardization

### 3. Decision Logic

The BUY/REJECT decision uses a combination approach:
- **REJECT** if:
  - Any critical defects exist, OR
  - Total refurb cost exceeds threshold (configurable via `MAX_REFURB_COST_THRESHOLD`)
- **BUY** otherwise

This balances both safety (critical defects) and economics (cost threshold).

### 4. Draft State Management

Inspections can be in `draft` state, allowing:
- Incremental updates before submission
- Multiple inspection sessions
- Ability to save work in progress

Once submitted, inspections become read-only to maintain data integrity.

### 5. Automatic Cost Calculation

Total refurb cost is automatically recalculated when:
- Defects are added
- Defects are updated (if implemented)
- Inspection is submitted

This ensures cost accuracy throughout the inspection process.

### 6. RESTful Nested Resources

Nested routes (`/inspections/:id/points`, `/points/:id/defects`) provide:
- Clear resource hierarchy
- Intuitive API structure
- Easy to understand relationships

### 7. Mock Media Upload

Media uploads are mocked (generate URLs without actual file storage) to:
- Simplify implementation
- Focus on core business logic
- Easy to replace with real storage service later

## Trade-offs & Assumptions

### Trade-offs

1. **No Authentication**: Simplified for assignment scope
   - Production would need user authentication and authorization
   - Would track inspector identity

2. **No File Storage**: Mock media uploads
   - Production would need cloud storage (S3, Cloudinary, etc.)
   - Would need file validation and size limits

3. **Simple UI**: Focus on functionality over polish
   - Production would need better UX/UI design
   - Would benefit from loading states, error handling, etc.

4. **Single Decision Logic**: Fixed threshold approach
   - Production might need configurable rules per bike type
   - Could use rule engine for complex logic

### Assumptions

1. One inspection per bike at a time (can be extended to multiple)
2. Inspection points are independent (no dependencies)
3. Defect costs are additive (no discounts for bulk fixes)
4. Media is informational only (doesn't affect decision logic)

## Sample Data

### Sample Bike with Inspection

The system includes the following sample data structure:

**Bike:**
- Make: "Trek"
- Model: "Mountain Bike 100"
- Year: 2020
- Purchase Price: $300

**Inspection:**
- Status: submitted
- Points:
  1. **Frame** - Pass
     - No defects
  2. **Wheels** - Fail
     - Defect: "Rim damage" (major, $50)
     - Defect: "Tire wear" (minor, $25)
  3. **Brakes** - Fail
     - Defect: "Brake pad wear" (major, $40)
  4. **Chain** - Fail
     - Defect: "Rust" (critical, $30)
     - Media: 1 image

- Total Refurb Cost: $145
- Decision: REJECT (due to critical defect)
- Summary: Auto-generated summary with point counts and defect breakdown

## Extensibility

The system is designed to be easily extended:

1. **New Inspection Points**: Add to predefined categories or use custom
2. **New Defect Types**: Add via form (no schema changes needed)
3. **Decision Logic**: Modify `decisionService.js` for new rules
4. **Media Storage**: Replace mock upload with real storage service
5. **Additional Fields**: Add to models as needed (e.g., inspector name, location)

## Running the Application

1. Start MongoDB
2. Start backend: `cd backend && npm start`
3. Start frontend: `cd frontend && npm run dev`
4. Open browser to `http://localhost:3000`

## Future Enhancements (Production Considerations)

- User authentication and authorization
- Real file storage for media
- Inspection templates
- Reporting and analytics
- Email notifications
- Audit logging
- API rate limiting
- Input validation and sanitization
- Error handling middleware
- Database indexing for performance
- Caching layer
- Unit and integration tests
