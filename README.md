# Angular Customer Feedback Application

A web-based customer feedback application built with Angular 9 and TypeScript. It allows customers to rate food products and delivery services through a unique feedback link, provide comments, and submit their evaluations to an external REST API.

## Features

### Customer Feedback
- Display feedback forms using unique customer feedback links.
- Rate delivery and courier services using a five-star rating system.
- Provide individual ratings for food products or dishes.
- Add optional written comments.
- Submit feedback to the backend API.

### Feedback Link Management
- Check the status of a feedback link before displaying the form.
- Handle expired feedback links.
- Identify links that have already been used.
- Handle invalid or non-existing feedback links.
- Display a confirmation page after successful submission.

### User Interface
- Responsive feedback form layout.
- Interactive five-star rating controls.
- Angular Material components.
- Bootstrap-based styling.
- Toast notifications for submission confirmation.

## Technology Stack

| Area | Technologies |
|---|---|
| Framework | Angular 9 |
| Language | TypeScript |
| UI Components | Angular Material |
| UI Framework | Bootstrap 4 |
| Rating Component | ng-bootstrap |
| Notifications | ngx-toastr |
| Reactive Programming | RxJS |
| Routing | Angular Router |
| HTTP Communication | Angular HttpClient |
| Testing | Jasmine, Karma, Protractor |

## Application Workflow

1. A customer opens a unique feedback link.
2. The application extracts the feedback link ID from the URL.
3. It checks the link status through the backend API.
4. If the link is valid, the application retrieves the relevant food items.
5. The customer rates the delivery service and individual dishes.
6. The customer can optionally provide additional comments.
7. The application submits the feedback to the backend API.
8. After successful submission, the customer is redirected to a thank-you page.

## Feedback Link Status Handling

The application handles different feedback link statuses:

| Status | Application Behaviour |
|---|---|
| REGULAR | Loads the feedback form and associated dishes |
| FILLED | Redirects to the already-submitted page |
| EXPIRED | Redirects to the expired-link page |
| LINKNOTEXIST | Redirects to the main website |

## API Integration

The application communicates with an external REST API using Angular HttpClient.

The API base URL is configured in the Angular environment files.

### Feedback Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/Products/Feedback/Status/{linkId}` | Checks feedback link status |
| GET | `/Products/Feedback/Dishes/{linkId}` | Retrieves dishes for the feedback form |
| PUT | `/Products/Feedback/Responses/{linkId}` | Submits customer feedback |

### Feedback Data

The submitted feedback contains:

- Delivery rating.
- Customer comment.
- Individual dish ratings.
- Corresponding recipe IDs.

## Project Structure

```text
ng-feedback-app/
│
├── e2e/                         # End-to-end testing
│
├── src/
│   ├── app/
│   │   ├── feedback/
│   │   │   ├── feedback-evaluation/
│   │   │   ├── feedback-expired/
│   │   │   ├── feedback-alreadyfilled/
│   │   │   ├── feedback-thankyou/
│   │   │   ├── services/
│   │   │   ├── feedback-routing.module.ts
│   │   │   └── feedback.module.ts
│   │   │
│   │   ├── app-routing.module.ts
│   │   └── app.module.ts
│   │
│   ├── assets/                  # Images and static assets
│   ├── environments/            # Environment configuration
│   ├── index.html
│   ├── main.ts
│   └── styles.css
│
├── angular.json
├── package.json
├── package-lock.json
├── karma.conf.js
├── tsconfig.json
└── README.md
```

## Prerequisites

- Node.js and npm compatible with Angular 9.
- Angular CLI 9.
- Access to the external feedback REST API.

## Installation

Clone the repository:

```bash
git clone https://github.com/sumuongit/angular-customer-feedback-app.git

cd angular-customer-feedback-app
```

Install dependencies:

```bash
npm install
```

## Environment Configuration

Update the API URL in:

`src/environments/environment.ts`

Example:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:55496/api'
};
```

For production, configure the appropriate API URL in:

`src/environments/environment.prod.ts`

## Running the Application

Start the Angular development server:

```bash
ng serve
```

Open the application at:

```text
http://localhost:4200
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run build` | Builds the Angular application |
| `npm test` | Runs unit tests |
| `npm run lint` | Runs linting |
| `npm run e2e` | Runs end-to-end tests |

## Build for Production

Run:

```bash
ng build --prod
```

The production build output is generated in:

```text
dist/ngfeedbackapp/
```

## License

This project is provided for demonstration purposes. Please contact the repository owner regarding reuse or redistribution.
