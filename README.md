This is a trip planner designed to coordinate between multiple different people, trips and activities.
Currently, the website itself is partially built. It stores trips, shows them only to relevent users, and allows you to invite other users to a trip. The database is mostly built, though race conditions are not currently handled, and the scheduling features are not yet functional.

It uses next.js, typescript, tailwind and supabase with postgress for the database, auth and rls

Uses RLS as the primary security boundary to ensure that users only have accesss to trips they are part of

Atomic databse functions:
create trip - inserts the trip and the owner's membership in one transaction
join trip - validates an invite token and can be called repeatedly
kept rls functions rather than client calls so that all synchronization happens through the database instead of distributed across multiple clients

Upcomming:
Availability overlap algorithm - allows people to list their entire availabilty and potential itinerary to decide optimal timing
real time collaborative itinerary - ensures that conflicts and race conditions do not happen, again synchronization throught the database instead of client side
