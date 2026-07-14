# Database Design

## Core Entities
### Line
Represents a metro line such as Red, Blue, or Green.

Fields:
- id
- name
- code
- color

### Station
Represents a physical station on the metro network.

Fields:
- id
- name
- code
- latitude
- longitude
- lineId

### Connection
Represents an adjacency between stations on a line.

Fields:
- id
- fromStationId
- toStationId
- lineId
- distance
- travelTime
- isTransfer

### Route
Represents a computed route result for a specific search.

Fields:
- id
- originStationId
- destinationStationId
- pathSummary
- totalTravelTime
- transferCount
- createdAt

### RouteStop
Represents the ordered stations inside a computed route.

Fields:
- id
- routeId
- stationId
- sequence
- lineId

## Relationship Notes
- A line has many stations and many connections.
- A station may belong to one or more lines when transfer stations are modeled.
- A route has many stops.
- Route results are persisted for historical or analytical purposes.

## Design Considerations
- Use UUID or auto-increment primary keys.
- Add indexes for station names and line codes.
- Ensure constraints protect data integrity for station-to-station relationships.
