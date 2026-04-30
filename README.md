# Product Listing App

## Overview
This is a React application that fetches and displays products from an API. It demonstrates the use of custom hooks, state management, and conditional rendering.

## Setup Instructions
1. Install dependencies:
   npm install

2. Run the development server:
   npm run dev

3. Open browser:
   http://localhost:5173

## Custom Hook: useFetch
The useFetch hook is used to fetch data from an API.
It manages:
- Loading state
- Error handling
- API response data

It uses useEffect to call the API when the component loads.

## API Used
https://api.escuelajs.co/api/v1/products

This API returns a list of products including title, price, and image.