-- ============================================================================
-- Basic RLS policies: availability, itin_items, lodging_options, trip_members
-- ============================================================================
--
-- Depends on: is_trip_member(p_trip_id uuid) security definer function.
--
-- Rules followed throughout:
--   * Reading trip content requires membership.
--   * Creating or editing trip content requires membership, and new rows
--     must be attributed to the current user.
--   * Deleting your own contribution only requires that it's yours, so a
--     user can still clean up after leaving a trip.
--   * (select auth.uid()) is wrapped so Postgres evaluates it once per query.
--
-- Safe to re-run: each policy is dropped first if it already exists.
--
-- NOT covered here (deliberately left for manual work):
--   * trips update + column grants
--   * join_trip(token) function (trip_members has NO insert policy on purpose)
--   * create-trip-with-membership function
--   * shares_trip_with + profiles policy changes
-- ============================================================================


-- ----------------------------------------------------------------------------
-- availability
--   members read everyone's availability on the trip
--   users add and remove only their own dates
--   no update policy: marking is an insert, unmarking is a delete
-- ----------------------------------------------------------------------------
alter table availability enable row level security;

drop policy if exists "availability: members can read" on availability;
create policy "availability: members can read"
  on availability for select to authenticated
  using ( is_trip_member(trip_id) );

drop policy if exists "availability: members add own dates" on availability;
create policy "availability: members add own dates"
  on availability for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and is_trip_member(trip_id)
  );

drop policy if exists "availability: users remove own dates" on availability;
create policy "availability: users remove own dates"
  on availability for delete to authenticated
  using ( user_id = (select auth.uid()) );


-- ----------------------------------------------------------------------------
-- itin_items
--   the itinerary is collaborative: any member can read, add, edit, delete
-- ----------------------------------------------------------------------------
alter table itin_items enable row level security;

drop policy if exists "itin_items: members can read" on itin_items;
create policy "itin_items: members can read"
  on itin_items for select to authenticated
  using ( is_trip_member(trip_id) );

drop policy if exists "itin_items: members can add" on itin_items;
create policy "itin_items: members can add"
  on itin_items for insert to authenticated
  with check (
    is_trip_member(trip_id)
    and created_by = (select auth.uid())
  );

-- with check stops a member moving an item into a trip they don't belong to
drop policy if exists "itin_items: members can edit" on itin_items;
create policy "itin_items: members can edit"
  on itin_items for update to authenticated
  using      ( is_trip_member(trip_id) )
  with check ( is_trip_member(trip_id) );

drop policy if exists "itin_items: members can delete" on itin_items;
create policy "itin_items: members can delete"
  on itin_items for delete to authenticated
  using ( is_trip_member(trip_id) );


-- ----------------------------------------------------------------------------
-- lodging_options
--   any member can read and suggest options
--   only the person who added an option can edit or delete it
-- ----------------------------------------------------------------------------
alter table lodging_options enable row level security;

drop policy if exists "lodging_options: members can read" on lodging_options;
create policy "lodging_options: members can read"
  on lodging_options for select to authenticated
  using ( is_trip_member(trip_id) );

drop policy if exists "lodging_options: members can add" on lodging_options;
create policy "lodging_options: members can add"
  on lodging_options for insert to authenticated
  with check (
    is_trip_member(trip_id)
    and added_by = (select auth.uid())
  );

-- using: must be yours and you must still be on the trip
-- with check: can't reassign it to someone else or move it to another trip
drop policy if exists "lodging_options: adder can edit" on lodging_options;
create policy "lodging_options: adder can edit"
  on lodging_options for update to authenticated
  using (
    added_by = (select auth.uid())
    and is_trip_member(trip_id)
  )
  with check (
    added_by = (select auth.uid())
    and is_trip_member(trip_id)
  );

drop policy if exists "lodging_options: adder can delete" on lodging_options;
create policy "lodging_options: adder can delete"
  on lodging_options for delete to authenticated
  using ( added_by = (select auth.uid()) );


-- ----------------------------------------------------------------------------
-- trip_members
--   members see who else is on their trips
--   a user can remove themselves (leave a trip)
--   NO insert policy: joining must go through join_trip(token)
--   NO update policy: role changes are not supported yet
--
--   No recursion here: is_trip_member is security definer, so its internal
--   query against trip_members does not trigger this policy again.
-- ----------------------------------------------------------------------------
alter table trip_members enable row level security;

drop policy if exists "trip_members: members see co-members" on trip_members;
create policy "trip_members: members see co-members"
  on trip_members for select to authenticated
  using ( is_trip_member(trip_id) );

drop policy if exists "trip_members: users can leave" on trip_members;
create policy "trip_members: users can leave"
  on trip_members for delete to authenticated
  using ( user_id = (select auth.uid()) );
