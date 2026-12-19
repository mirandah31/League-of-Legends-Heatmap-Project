# League of Legends Player Heatmap

A web application that visualizes player movement patterns across League of Legends matches. Using data retrieved from the Riot Games API, the application generates heatmaps to illustrate areas of the map where players spend the most time.

## Features
- Match Data Retrieval: Retrieves player match history and match details through the Riot Games API.
- Coordinate Processing: Extracts and transforms in-game player coordinates for visualization.
- Heatmap Generation: Visualizes player movement density using HTML Canvas.
- Data Caching: Uses localStorage to reduce redundant API requests.

## Technologies
- JavaScript
- Node.js
- Express.js
- HTML/CSS
- HTML Canvas
- Riot Games API

## Demo
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/d54385f2-f0f3-4d40-92c6-038c67a234f3" />


## Setup

1. Clone the repository:
   ```bash
   git clone YOUR_REPOSITORY_URL
   cd League-of-Legends-Heatmap-Project
   ```

2. Navigate to the backend directory and install dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Create a `.env` file inside the `backend` directory and add your Riot Games API key:
   ```env
   RIOT_API_KEY=your_api_key_here
   ```

4. Start the backend server:
   ```bash
   npm start
   ```

5. Open a separate terminal in the project root directory and start the frontend server:
   ```bash
   python -m http.server 5500
   ```

6. Open the application in your browser:
   ```
   http://localhost:5500/frontend/
   ```

## Future Improvements
- API rate-limit handling.
- Additional match filters.
- Improved heatmap visualization.
