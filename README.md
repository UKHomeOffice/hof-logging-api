# HOF Logging API

The hof-logging-api is an API driven service to support logging requests from other services. The typical use case for this API is to support services which cannot log on the server side, but need service level information to be logged into a shared logging capability (such as Opensearch). 

This API was built originally to support web-messengers; a client-side single page application written in React, which has no support for server-side logging. 

# API Design

## Log Endpoint

| Method | Path      | Description                | Required Payload Fields | Option Payload Fields |
|--------|-----------|----------------------------|--------------------------|-----------------------|
| POST   | /log      | Submit a log entry         | timestamp, level, service, message | metadata     |

Example request payload (without optional data)
```
POST /log
{
  "timestamp": "2025-01-01T10:30:00.000Z",
  "service": "example-service",
  "level": "info",
  "message": "Message to log"
}
```

Example request payload (with optional metadata)
```
POST /log
{
  "timestamp": "2025-01-01T10:30:00.000Z",
  "service": "example-service",
  "level": "info",
  "message": "Message to log",
  "metadata": {
    "traceID": "1111-2222-3333-4444"
  }
}
```


Example responses

```
200 OK
{
  "result": "success"
}

400 Bad Request
{
  "result": "Invalid log request, expected fields: timestamp, service, level, message"
}
```

# Versioning

The service follows [semantic versioning](https://semver.org/) to version the changes made. Whenever the service is updated, the `version` property in the [package.json](./package.json) file MUST also be updated with an appropriate version number (adhering to semver guidelines). 

## Build

During the CI process, the `version` property will be checked against the previous changeset in `main`. If the version hasn't been updated as part of the changeset being built, the build will fail. (see `check_package_version` step in the [drone file](./.drone.yaml)).

> This is important because the version listed in the `package.json` file is used to tag the docker image that gets built.

# Development

## Running 

In order to run the service locally:

1. `yarn install`
2. `yarn start`

Docker environment:

1. `docker built -t logging-api:v1 .`
2. `docker run  -p 8080:8080 logging-api:v1`

## Test & Lint

### Testing 

The service uses Jest for the test running, config can be found in the [jest config file](./jest.config.js). In order to run the tests, just run: `yarn test`

### Linting

The service uses ESlint, the config can be found in the [eslint file](./eslint.config.js). To lint the service either run;

1. `yarn lint` 
2. `yarn lint:fix` (to auto apply fixes)

## Contributing

Follow the [Pull Request Template](./pull-request-template.md) when raising a pull request.

# Technology Stack

* Node (v20+)
* Winston (v3)
* Jest (v30)
* Supertest (v7)
* ESlint (v9)
* Drone
