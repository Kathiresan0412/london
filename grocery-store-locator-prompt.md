# Project: Off Licence Store Locator

Build a modern, responsive Off Licence Store Locator web application using Next.js.

## 1. Project Requirements

- Framework: Next.js (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Map: Leaflet + OpenStreetMap
- Data source: Local JSON file
- Deployment: Vercel
- No backend
- No database
- No authentication
- No external paid APIs

## 2. Main Objective

Create a public-facing off licence store locator where customers can find off licence shops using their UK postcodes.

The application should display off licence stores on an interactive map and provide essential shop information.

## 3. Static Store Data

Store all shop information in:

`src/data/stores.json`

Use the following initial postcode list:

- LL346UB
- LL651AU
- LL486BN
- LL552AB
- LL546PL
- LL346DA

Each store should have the following structure:

```json
{
  "id": 1,
  "name": "Off Licence Store",
  "category": "Off Licence",
  "postcode": "LL34 6UB",
  "address": "",
  "phone": "",
  "latitude": null,
  "longitude": null,
  "openingHours": "",
  "description": ""
}
```

Important:
- Do not invent store names, phone numbers, addresses or coordinates.
- Verify and normalize UK postcodes.
- Support missing information gracefully.
- Keep all store data in JSON.
- Do not use a database.

## 4. Interactive Map

Implement an interactive map with:

- Display all available off licence store locations.
- Show a marker for each store.
- Clicking a marker should open a popup.
- Popup should display store name, postcode and phone number.
- Provide a Google Maps directions link.
- Make the map responsive on mobile and desktop.

Only show markers when valid coordinates are available.

## 5. Postcode Search

Create a postcode search feature.

Customers should be able to:
- Enter a UK postcode.
- Search for matching stores.
- View store information.
- See matching stores on the map.
- View the location and directions.

For nearby-store search, implement a postcode geocoding service using a free provider such as postcodes.io. Do not require an API key. Handle API errors and invalid postcodes gracefully.

Keep store records static in JSON. External geocoding is only for resolving coordinates.

## 6. Store Listing

Below the map, display store cards containing:

- Store name
- Off Licence category
- Full address
- Postcode
- Contact number
- Opening hours
- View on map button
- Get directions button
- Call button

Hide fields that are not available.

## 7. UI/UX Design

Design a clean, professional off licence store locator.

Design requirements:
- Modern and minimal interface.
- Green and white color theme.
- Mobile-first responsive design.
- Easy-to-use postcode search bar.
- Attractive store cards.
- Clear map markers.
- Loading indicators.
- Empty search results message.
- Error handling.

## 8. Suggested Project Structure

```text
app/
  page.tsx
  layout.tsx
  globals.css

components/
  StoreMap.tsx
  StoreCard.tsx
  PostcodeSearch.tsx
  StoreList.tsx
  Header.tsx

data/
  stores.json

lib/
  postcode.ts
  distance.ts
  stores.ts

types/
  store.ts
```

## 9. Technical Requirements

- Use Next.js App Router.
- Use dynamic imports for Leaflet to avoid SSR errors.
- Keep components reusable.
- Use TypeScript interfaces.
- Keep business data separate from UI components.
- Implement proper error handling.
- Avoid unnecessary dependencies.
- Optimize for performance and SEO.
- Do not use environment variables for static store data.
- Ensure the project builds successfully.

## 10. Vercel Deployment

The project must be ready for deployment on Vercel.

Requirements:
- Compatible with Vercel deployment.
- No database configuration.
- No server setup required beyond Next.js.
- Include a README.md with installation and deployment instructions.

## Final Expected Result

Deliver a fully functional off licence store locator website.

Customers should be able to:

1. Open the website.
2. Search using a UK postcode.
3. Find off licence stores.
4. View store details.
5. See store locations on an interactive map.
6. Contact shops by phone.
7. Get directions using Google Maps.

The application must use static JSON data for store records and must not require a database.
