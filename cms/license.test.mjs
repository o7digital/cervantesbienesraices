import test from "node:test";
import assert from "node:assert/strict";
import {checkStudioLicense} from "../src/lib/studio/license.ts";

test("a revoked installation, unrelated tenant or network failure cannot authorize a studio operation", async t=>{
  const scope="studio:olivia";
  delete process.env.STUDIO_LICENSE_CREDENTIAL;
  assert.equal(await checkStudioLicense(scope),503);
  Object.assign(process.env,{STUDIO_CRM_API_URL:"https://api.example.invalid/api",STUDIO_LICENSE_SITE:"pilot.invalid",STUDIO_CRM_TENANT_ID:"A",STUDIO_LICENSE_CREDENTIAL:"a".repeat(43)});
  let tenantId="A", revoked=false, down=false;
  t.mock.method(globalThis,"fetch",async(url,options)=>{
    assert.equal(options.redirect,"error");
    assert.equal(options.cache,"no-store");
    if(down)throw Error("offline");
    if(url.endsWith("/token"))return Response.json({access_token:"b".repeat(43)},{status:revoked?401:200});
    assert.equal(options.headers.Authorization,"Bearer "+"b".repeat(43));
    return Response.json({tenantId,scope,binding:"pilot.invalid"});
  });
  assert.equal(await checkStudioLicense(scope),200);
  assert.equal(await checkStudioLicense("studio:crm"),403);
  tenantId="B";assert.equal(await checkStudioLicense(scope),403);
  tenantId="A";revoked=true;assert.equal(await checkStudioLicense(scope),403);
  down=true;assert.equal(await checkStudioLicense(scope),503);
});
