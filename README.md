# AI Notes Summarizer - Frontend

A React-based frontend for the AI Notes Summarizer application that allows users to create, edit, and share AI-generated summaries from meeting transcripts.

## Features

- **Create Summaries**: Upload meeting transcripts and generate AI-powered summaries
- **Custom Instructions**: Provide specific instructions for how the AI should format the summary
- **Edit Summaries**: Edit generated summaries before sharing
- **Search & Manage**: Search through summaries by title and manage existing summaries
- **Email Sharing**: Share summaries via email (when backend email functionality is enabled)
- **Responsive Design**: Works on desktop and mobile devices

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Backend server running on `http://localhost:8081`

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

1. Start the development server:
   ```bash
   npm start
   ```

2. Open your browser and navigate to `http://localhost:3000`

3. The application will automatically proxy API requests to the backend server at `http://localhost:8081`

## Available Scripts

- `npm start` - Starts the development server
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from Create React App (not recommended)

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SummaryForm.js      # Form for creating new summaries
│   │   ├── SummaryList.js      # List and search all summaries
│   │   └── SummaryDetail.js    # View, edit, and share individual summaries
│   ├── services/
│   │   └── api.js              # API service for backend communication
│   ├── App.js                  # Main application component
│   ├── App.css                 # App-specific styles
│   ├── index.js                # Application entry point
│   └── index.css               # Global styles
├── package.json
└── README.md
```

## API Integration

The frontend communicates with the backend through the following endpoints:

- `POST /api/summaries` - Create a new summary
- `POST /api/summaries/test` - Create a test summary
- `GET /api/summaries` - Get all summaries
- `GET /api/summaries/{id}` - Get a specific summary
- `PUT /api/summaries/{id}/edit` - Update edited summary
- `DELETE /api/summaries/{id}` - Delete a summary
- `GET /api/summaries/search` - Search summaries by title
- `GET /api/summaries/recent` - Get recent summaries
- `POST /api/summaries/{id}/share` - Share summary via email

## Usage

1. **Create a Summary**:
   - Navigate to "Create Summary"
   - Enter a title for your summary
   - Paste your meeting transcript
   - Optionally add custom instructions
   - Click "Generate Summary"

2. **Edit a Summary**:
   - View any summary from the list
   - Edit the summary in the editable text area
   - Click "Save Changes"

3. **Search Summaries**:
   - Go to "View All" summaries
   - Use the search bar to find summaries by title

4. **Share Summaries**:
   - Open a summary detail page
   - Click "Share via Email"
   - Enter recipient email addresses
   - Add subject and message (optional)
   - Click "Send Email"

## Configuration

The application is configured to proxy API requests to `http://localhost:8081` by default. If your backend runs on a different port, update the `proxy` field in `package.json`.

## Troubleshooting

- **Backend Connection Issues**: Ensure your backend server is running on port 8081
- **CORS Errors**: The backend should have CORS enabled for `http://localhost:3000`
- **API Errors**: Check the browser console for detailed error messages

## Development

The application is built with:
- React 18
- React Router for navigation
- Axios for API communication
- CSS for styling (no external UI libraries)

## Building for Production

To create a production build:

```bash
npm run build
```

The build files will be created in the `build/` directory and can be served by any static file server. 