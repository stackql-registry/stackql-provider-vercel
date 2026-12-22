--- 
title: routers
hide_title: false
hide_table_of_contents: false
keywords:
  - routers
  - ai_gateway
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the routers resource in the vercel ai_gateway service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>routers</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="routers" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.ai_gateway.routers" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

Active and archived router configurations owned by the authenticated team.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="instance_id" /></td>
    <td><code>string</code></td>
    <td>The concrete model-provider instance this VMC resolves to. (wire: instanceId)</td>
</tr>
<tr>
    <td><CopyableCode code="owner_id" /></td>
    <td><code>string</code></td>
    <td>Team (owner) that owns this VMC. (wire: ownerId)</td>
</tr>
<tr>
    <td><CopyableCode code="display_name" /></td>
    <td><code>string</code></td>
    <td>Human-readable name for UI. (wire: displayName)</td>
</tr>
<tr>
    <td><CopyableCode code="allow_fallback_from_fast" /></td>
    <td><code>boolean</code></td>
    <td>Allow fallback from fast to standard providers on failure. (false, true) (wire: allowFallbackFromFast)</td>
</tr>
<tr>
    <td><CopyableCode code="auto_router_default_version" /></td>
    <td><code>number</code></td>
    <td>For the team's `auto` router: the Vercel default version the team last saved against. (wire: autoRouterDefaultVersion)</td>
</tr>
<tr>
    <td><CopyableCode code="base_url" /></td>
    <td><code>string</code></td>
    <td>For kind=relay: URL the gateway forwards requests to as a transparent proxy. (wire: baseUrl)</td>
</tr>
<tr>
    <td><CopyableCode code="byok_credential_ids" /></td>
    <td><code>array</code></td>
    <td>BYOK credential IDs allowed for this VMC. (wire: byokCredentialIds)</td>
</tr>
<tr>
    <td><CopyableCode code="caching" /></td>
    <td><code>string</code></td>
    <td>Use caching if available. (auto)</td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>number</code></td>
    <td>Creation timestamp (epoch ms). (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="created_by" /></td>
    <td><code>string</code></td>
    <td>User or app id that created this VMC. (wire: createdBy)</td>
</tr>
<tr>
    <td><CopyableCode code="deleted" /></td>
    <td><code>boolean</code></td>
    <td>Whether this VMC is soft-deleted. (false, true)</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional description for UI.</td>
</tr>
<tr>
    <td><CopyableCode code="disallow_prompt_training" /></td>
    <td><code>boolean</code></td>
    <td>Only use providers that will not train on your prompts. (false, true) (wire: disallowPromptTraining)</td>
</tr>
<tr>
    <td><CopyableCode code="has" /></td>
    <td><code>array</code></td>
    <td>Limit providers to those with these features.</td>
</tr>
<tr>
    <td><CopyableCode code="hipaa_compliant" /></td>
    <td><code>boolean</code></td>
    <td>Only use HIPAA-compliant providers. (false, true) (wire: hipaaCompliant)</td>
</tr>
<tr>
    <td><CopyableCode code="inference_region" /></td>
    <td><code>object</code></td>
    <td>Region pinned on the VMC for system-credential routing (alias/router only). (wire: inferenceRegion)</td>
</tr>
<tr>
    <td><CopyableCode code="kind" /></td>
    <td><code>string</code></td>
    <td>VMC kind: alias, relay, or router.</td>
</tr>
<tr>
    <td><CopyableCode code="model_slug" /></td>
    <td><code>string</code></td>
    <td>Canonical model slug this VMC maps to (e.g. "creator/model"). Not used by kind=router. (wire: modelSlug)</td>
</tr>
<tr>
    <td><CopyableCode code="models" /></td>
    <td><code>array</code></td>
    <td>For kind=router: ordered candidates, bare slugs/references or `&#123; slug, ...attributes &#125;`. For kind=alias: ordered fallback model slugs, optionally led by one conditional `&#123; model, when &#125;` entry, used when the primary model's answers match `when`.</td>
</tr>
<tr>
    <td><CopyableCode code="observability_tags" /></td>
    <td><code>array</code></td>
    <td>Observability tags attached to requests through this VMC. (wire: observabilityTags)</td>
</tr>
<tr>
    <td><CopyableCode code="provider_only" /></td>
    <td><code>array</code></td>
    <td>Restrict routing to only these providers. (wire: providerOnly)</td>
</tr>
<tr>
    <td><CopyableCode code="provider_options" /></td>
    <td><code>object</code></td>
    <td>Arbitrary per-provider AI SDK options, keyed by gateway provider slug. (wire: providerOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="provider_order" /></td>
    <td><code>array</code></td>
    <td>Ordered list of providers to try as fallbacks on failure. (wire: providerOrder)</td>
</tr>
<tr>
    <td><CopyableCode code="provider_timeouts" /></td>
    <td><code>object</code></td>
    <td>Per-request provider timeouts in ms, keyed by provider slug for BYOK credentials. (wire: providerTimeouts)</td>
</tr>
<tr>
    <td><CopyableCode code="selector" /></td>
    <td><code>string</code></td>
    <td>For kind=router: how to order candidates. Absent means declared order. (cost, intelligence, tps, ttft)</td>
</tr>
<tr>
    <td><CopyableCode code="selector_options" /></td>
    <td><code>object</code></td>
    <td>For kind=router: option slices keyed by selector name; each selector owns its slice's shape. (wire: selectorOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="service_tier" /></td>
    <td><code>string</code></td>
    <td>Service tier for providers that support it. (fast, flex, priority) (wire: serviceTier)</td>
</tr>
<tr>
    <td><CopyableCode code="sort" /></td>
    <td><code>string</code></td>
    <td>Rank eligible providers by an attribute. (cost, latency, price, throughput, tps, ttft)</td>
</tr>
<tr>
    <td><CopyableCode code="speed" /></td>
    <td><code>string</code></td>
    <td>Only use fastest providers with short timeouts. (fast)</td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td>UI lifecycle status: draft, active, or archived.</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>number</code></td>
    <td>Last update timestamp (epoch ms). (wire: updatedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_by" /></td>
    <td><code>string</code></td>
    <td>User or app id that last updated this VMC. (wire: updatedBy)</td>
</tr>
<tr>
    <td><CopyableCode code="virtual_model_slug" /></td>
    <td><code>string</code></td>
    <td>Client-facing alias used as the model slug in Gateway calls. (wire: virtualModelSlug)</td>
</tr>
<tr>
    <td><CopyableCode code="visibility" /></td>
    <td><code>string</code></td>
    <td>Visibility in listings: public, internal, or stealth.</td>
</tr>
<tr>
    <td><CopyableCode code="zero_data_retention" /></td>
    <td><code>boolean</code></td>
    <td>Only use providers with zero data retention. (false, true) (wire: zeroDataRetention)</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-owner_id"><code>owner_id</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List the authenticated team's active and archived custom routers.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-owner_id">
    <td><CopyableCode code="owner_id" /></td>
    <td><code>string</code></td>
    <td>The owner (team) ID to list routers for. Only trusted-origin callers use this. Public callers select their team with `teamId` or `slug`, and a supplied ownerId never overrides the authenticated team. (wire: ownerId)</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
</tr>
<tr id="parameter-team_id">
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td>The Team identifier to perform the request on behalf of. (wire: teamId)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

List the authenticated team's active and archived custom routers.

```sql
SELECT
instance_id,
owner_id,
display_name,
allow_fallback_from_fast,
auto_router_default_version,
base_url,
byok_credential_ids,
caching,
created_at,
created_by,
deleted,
description,
disallow_prompt_training,
has,
hipaa_compliant,
inference_region,
kind,
model_slug,
models,
observability_tags,
provider_only,
provider_options,
provider_order,
provider_timeouts,
selector,
selector_options,
service_tier,
sort,
speed,
status,
updated_at,
updated_by,
virtual_model_slug,
visibility,
zero_data_retention
FROM vercel.ai_gateway.routers
WHERE owner_id = '{{ owner_id }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>
