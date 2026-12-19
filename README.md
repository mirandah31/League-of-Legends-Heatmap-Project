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
1. Clone the repository.
2. Run npm install.
3. Create a .env file and add your Riot API key.
4. Run npm start.

## Future Improvements
- API rate-limit handling.
- Additional match filters.
- Improved heatmap visualization.
