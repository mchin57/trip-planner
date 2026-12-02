create or replace function invite2name (p_invite_token uuid) returns text language plpgsql security definer
set
    search_path = public as $$
begin
    if auth.uid() is null then
        RAISE exception 'User is not logged in';
    end if;

    return (select name from trips
    where invite_token = p_invite_token);
        
end;
$$;