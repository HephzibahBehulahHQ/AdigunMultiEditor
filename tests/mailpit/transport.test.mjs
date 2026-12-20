import test from 'node:test';import assert from 'node:assert/strict';
import {ownedLoopbackURL,providerOrigin,productOrigin} from './isolated-provider.mjs';
test('native Fetch URL objects preserve the product OTP redirect while targeting only local Auth',()=>{
 const source=new URL('/auth/v1/otp',providerOrigin);source.searchParams.set('redirect_to',productOrigin);
 for(const input of [source,source.href,new Request(source)]){const target=ownedLoopbackURL(input);assert.equal(target.origin,'http://127.0.0.1:54321');assert.equal(target.pathname,'/auth/v1/otp');assert.equal(target.searchParams.get('redirect_to'),productOrigin);}
});
test('foreign origins, product prefixes, paths and unexpected redirect queries stay refused',()=>{
 for(const source of ['https://other.invalid/auth/v1/otp',providerOrigin+'/rest/v1/rpc/other_product_rpc',providerOrigin+'/auth/v1/admin/users',providerOrigin+'/auth/v1/otp?redirect_to=https%3A%2F%2Fother.invalid',providerOrigin+'/auth/v1/user?token=forbidden'])assert.throws(()=>ownedLoopbackURL(source));
});
