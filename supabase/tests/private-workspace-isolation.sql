-- Disposable CI role checks only. The real Auth schema must never receive fixture rows.
begin;
do $$ begin
  if current_database() <> 'multieditor_contract_fixture'
    or exists(select 1 from adigunmultieditor_private.account_worker_key)
    or exists(select 1 from auth.users) then raise exception 'Empty CI fixture required'; end if;
end $$;
grant usage on schema auth to authenticated;
insert into auth.users values ('11111111-1111-4111-8111-111111111111','a@example.test',now(),false),('22222222-2222-4222-8222-222222222222','b@example.test',now(),false);
insert into auth.sessions values ('33333333-3333-4333-8333-333333333333','11111111-1111-4111-8111-111111111111',null),('44444444-4444-4444-8444-444444444444','22222222-2222-4222-8222-222222222222',now()+interval '1 hour');
insert into adigunmultieditor_private.product_accounts(user_id,login_email,password_hash) select id,email,'test-no-password' from auth.users;
insert into adigunmultieditor_private.verified_sessions(session_id,user_id,expires_at) select id,user_id,now()+interval '1 hour' from auth.sessions;
insert into adigunmultieditor_private.account_worker_key(proof_hash) values(sha256(convert_to(repeat('p',72),'UTF8')));
set role anon;
do $$begin
 begin perform public.adigunmultieditor_workspace(repeat('p',72),'project-list',null,null,'{}');raise exception 'Anon workspace allowed';exception when insufficient_privilege then null;end;
end$$;
reset role;set role authenticated;
do $test$
declare a uuid:='11111111-1111-4111-8111-111111111111';b uuid:='22222222-2222-4222-8222-222222222222';sid uuid:='33333333-3333-4333-8333-333333333333';bsid uuid:='44444444-4444-4444-8444-444444444444';r jsonb;rev bigint;pr bigint;
 doc jsonb:='{"schemaVersion":1,"id":"same-id","name":"A native","kind":"multieditor-native","data":{"title":"A native","pages":[{"name":"Main","parts":[{"id":"R1","type":"R","x":0,"y":0}],"wires":[]}]}}';
begin
 perform set_config('request.jwt.claims',jsonb_build_object('sub',a,'session_id',sid,'is_anonymous',false,'exp',4102444800)::text,false);
 begin perform 1 from adigunmultieditor_private.workspace_projects;raise exception 'Direct projects allowed';exception when insufficient_privilege then null;end;
 begin perform 1 from adigunmultieditor_private.workspace_profiles;raise exception 'Direct profiles allowed';exception when insufficient_privilege then null;end;
 assert public.adigunmultieditor_workspace('wrong','project-list',a,sid,'{}')->>'error'='unauthorized','Worker proof required';
 assert public.adigunmultieditor_workspace(repeat('p',72),'project-list',b,sid,'{}')->>'error'='unauthorized','Owner mismatch denied';
 assert public.adigunmultieditor_workspace(repeat('p',72),'project-list',a,bsid,'{}')->>'error'='unauthorized','Session mismatch denied';
 r:=public.adigunmultieditor_workspace(repeat('p',72),'project-save',a,sid,jsonb_build_object('id','same-id','expectedRevision',null,'document',doc));assert r->>'ok'='true',r::text;rev:=(r#>>'{project,revision}')::bigint;
 assert r#>'{project,document,data}'=doc->'data','Original native document retained';
 assert public.adigunmultieditor_workspace(repeat('p',72),'project-save',a,sid,jsonb_build_object('id','same-id','expectedRevision',null,'document',doc))->>'error'='conflict','Duplicate create rejected';
 assert public.adigunmultieditor_workspace(repeat('p',72),'project-save',a,sid,jsonb_build_object('id','same-id','expectedRevision',rev+1,'document',doc))->>'error'='conflict','Stale revision rejected';
 assert public.adigunmultieditor_workspace(repeat('p',72),'project-save',a,sid,jsonb_build_object('id','other','expectedRevision',null,'document',jsonb_set(doc,'{id}','"other"')- 'data'))->>'error'='invalid','Malformed native document rejected';
 r:=public.adigunmultieditor_workspace(repeat('p',72),'profile-save',a,sid,'{"displayName":"A profile","avatar":null,"expectedRevision":null}');assert r->>'ok'='true';pr:=(r#>>'{profile,revision}')::bigint;
 perform set_config('request.jwt.claims',jsonb_build_object('sub',b,'session_id',bsid,'is_anonymous',false,'exp',4102444800)::text,false);
 assert public.adigunmultieditor_workspace(repeat('p',72),'project-read',b,bsid,'{"id":"same-id"}')->>'error'='not-found','B direct guessed A id denied';
 assert public.adigunmultieditor_workspace(repeat('p',72),'project-list',b,bsid,'{}')->'projects'='[]'::jsonb,'B list empty';
 assert public.adigunmultieditor_workspace(repeat('p',72),'profile-read',b,bsid,'{}')->'profile'='null'::jsonb,'B profile empty';
 assert public.adigunmultieditor_workspace(repeat('p',72),'project-delete',b,bsid,jsonb_build_object('id','same-id','expectedRevision',rev))->>'error'='conflict','B cannot delete A';
 r:=public.adigunmultieditor_workspace(repeat('p',72),'project-save',b,bsid,jsonb_build_object('id','same-id','expectedRevision',null,'document',doc));assert r->>'ok'='true','B may use same id only in B namespace';
 perform set_config('request.jwt.claims',jsonb_build_object('sub',a,'session_id',sid,'is_anonymous',false,'exp',4102444800)::text,false);
 assert public.adigunmultieditor_workspace(repeat('p',72),'project-read',a,sid,'{"id":"same-id"}')#>>'{project,document,name}'='A native','A retains own';
 doc:=jsonb_set(jsonb_set(doc,'{name}','"A renamed"'),'{data,title}','"A renamed"');r:=public.adigunmultieditor_workspace(repeat('p',72),'project-save',a,sid,jsonb_build_object('id','same-id','expectedRevision',rev,'document',doc));assert r->>'ok'='true';assert (r#>>'{project,revision}')::bigint>rev;rev:=(r#>>'{project,revision}')::bigint;
 assert public.adigunmultieditor_workspace(repeat('p',72),'project-delete',a,sid,jsonb_build_object('id','same-id','expectedRevision',rev))->>'ok'='true';
 assert public.adigunmultieditor_workspace(repeat('p',72),'profile-delete',a,sid,jsonb_build_object('expectedRevision',pr))->>'ok'='true';
 assert public.adigunmultieditor_revoke_own_product_session(repeat('p',72));assert public.adigunmultieditor_workspace(repeat('p',72),'project-list',a,sid,'{}')->>'error'='unauthorized','Revoked replay denied';
end$test$;
reset role;
select 'PASS: actual private native projects/profile ACL, owner/session/proof, revision, CRUD and revoke' as result;
rollback;
