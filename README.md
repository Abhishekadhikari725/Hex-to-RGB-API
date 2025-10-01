# Hex to RGB Conversion REST API

A simple REST API built with Express.js that converts hexadecimal color codes to RGB values.

##  Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Technologies Used](#technologies-used)

##  Features

- Convert hex color codes to RGB values
- Support for both 3-digit (#F53) and 6-digit (#FF5733) hex formats
- Support for hex codes with or without # prefix
- RESTful API with GET and POST endpoints
- Comprehensive unit tests
- Integration tests for API endpoints
- Input validation and error handling

##  Project Structure

```
hex-to-rgb-api/
├── src/
│   ├── utils/
│   │   ├── hexToRgb.js          # Hex to RGB conversion function
│   │   └── hexToRgb.test.js     # Unit tests
│   ├── server.js                 # Express server and routes
│   └── server.test.js            # Integration tests
├── .gitignore                    # Git ignore file
├── package.json                  # Project dependencies
├── api-tests.rest               # REST Client test file
└── README.md                     # Documentation
```

##  Installation

1. Clone the repository:
```bash
git clone https://github.com/Abhishekadhikari725/Hex-to-RGB-API.git
cd hex-to-rgb-api
```

2. Install dependencies:
```bash
npm install
```

##  Running the Application

### Start the server:
```bash
npm start
```

### Development mode (with auto-restart):
```bash
npm run dev
```

The server will start on `http://localhost:3000`

##  API Endpoints

### 1. Get API Information
```http
GET /
```

**Response:**
```json
{
  "message": "Hex to RGB Conversion API",
  "endpoints": {
    "GET /api/convert/:hex": "Convert hex color to RGB",
    "POST /api/convert": "Convert hex color to RGB (body: { hex: \"#FF5733\" })"
  }
}
```

### 2. Convert Hex to RGB (GET)
```http
GET /api/convert/:hex
```

**Parameters:**
- `hex` (string): Hex color code (with or without #)

**Example Request:**
```http
GET /api/convert/FF5733
```

**Success Response (200):**
```json
{
  "hex": "#FF5733",
  "rgb": {
    "r": 255,
    "g": 87,
    "b": 51
  }
}
```

**Error Response (400):**
```json
{
  "error": "Invalid hex color code",
  "message": "Please provide a valid hex color (e.g., #FF5733 or FF5733)"
}
```

### 3. Convert Hex to RGB (POST)
```http
POST /api/convert
Content-Type: application/json

{
  "hex": "#FF5733"
}
```

**Request Body:**
```json
{
  "hex": "#FF5733"
}
```

**Success Response (200):**
```json
{
  "hex": "#FF5733",
  "rgb": {
    "r": 255,
    "g": 87,
    "b": 51
  }
}
```

**Error Response (400) - Missing hex:**
```json
{
  "error": "Missing hex parameter",
  "message": "Please provide a hex color in the request body"
}
```

##  Testing

### Run all tests:
```bash
npm test
```

### Run tests in watch mode:
```bash
npm run test:watch
```

### Test Coverage:
The project includes:
- **Unit Tests** (`src/utils/hexToRgb.test.js`): Tests for the hex-to-rgb conversion function
- **Integration Tests** (`src/server.test.js`): Tests for API endpoints

### Testing with REST Client or Postman:

#### Using VS Code REST Client:
1. Install the "REST Client" extension in VS Code
2. Open the `api-tests.rest` file
3. Click "Send Request" above any request

#### Using Postman:
1. Import the following requests:
   - GET `http://localhost:3000/api/convert/FF5733`
   - POST `http://localhost:3000/api/convert` with body `{"hex": "#FF5733"}`

##  Technologies Used

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **Jest**: Testing framework
- **Supertest**: HTTP assertion library for integration testing
- **Nodemon**: Development auto-restart tool

##  Example Usage

### Valid Hex Codes:
- `#FF5733` → `{ r: 255, g: 87, b: 51 }`
- `FF5733` → `{ r: 255, g: 87, b: 51 }`
- `#F53` → `{ r: 255, g: 85, b: 51 }`
- `F53` → `{ r: 255, g: 85, b: 51 }`
- `#000000` → `{ r: 0, g: 0, b: 0 }`
- `#FFFFFF` → `{ r: 255, g: 255, b: 255 }`

### Invalid Hex Codes:
- `GGGGGG` → Error: Invalid hex color code
- `FF` → Error: Invalid hex color code
- Empty string → Error: Invalid hex color code

## 📄 License

ISC

## 👤 Author

Abhishek Adhikari

---
