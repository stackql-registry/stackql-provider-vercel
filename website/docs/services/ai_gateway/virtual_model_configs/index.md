--- 
title: virtual_model_configs
hide_title: false
hide_table_of_contents: false
keywords:
  - virtual_model_configs
  - ai_gateway
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the virtual_model_configs resource in the vercel ai_gateway service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>virtual_model_configs</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="virtual_model_configs" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.ai_gateway.virtual_model_configs" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get_by_slug"
    values={[
        { label: 'get_by_slug', value: 'get_by_slug' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get_by_slug">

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
    <td><a href="#get_by_slug"><CopyableCode code="get_by_slug" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-vmc_slug"><code>vmc_slug</code></a></td>
    <td><a href="#parameter-owner_id"><code>owner_id</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Get a virtual model config by path slug</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-owner_id"><code>owner_id</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-include_archived"><code>include_archived</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List virtual model configs. For a team, returns all of its VMCs, or with `limit` or `cursor` one page ordered by `virtualModelSlug`. Across teams, pages newest-first. `includeArchived=false` omits archived VMCs.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-virtual_model_slug"><code>virtual_model_slug</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Create a virtual model config (VMC)</td>
</tr>
<tr>
    <td><a href="#update_by_slug"><CopyableCode code="update_by_slug" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-vmc_slug"><code>vmc_slug</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Update a virtual model config by path slug</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-virtual_model_slug"><code>virtual_model_slug</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Update a virtual model config</td>
</tr>
<tr>
    <td><a href="#delete_by_slug"><CopyableCode code="delete_by_slug" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-vmc_slug"><code>vmc_slug</code></a></td>
    <td><a href="#parameter-owner_id"><code>owner_id</code></a>, <a href="#parameter-updated_by"><code>updated_by</code></a>, <a href="#parameter-acting_ip"><code>acting_ip</code></a>, <a href="#parameter-acting_user_agent"><code>acting_user_agent</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Delete a virtual model config by path slug (soft delete)</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-virtual_model_slug"><code>virtual_model_slug</code></a></td>
    <td><a href="#parameter-owner_id"><code>owner_id</code></a>, <a href="#parameter-updated_by"><code>updated_by</code></a>, <a href="#parameter-acting_ip"><code>acting_ip</code></a>, <a href="#parameter-acting_user_agent"><code>acting_user_agent</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Delete a virtual model config (soft delete)</td>
</tr>
<tr>
    <td><a href="#get_by_query"><CopyableCode code="get_by_query" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td></td>
    <td><a href="#parameter-ownerId"><code>ownerId</code></a>, <a href="#parameter-virtualModelSlug"><code>virtualModelSlug</code></a>, <a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Get a virtual model config</td>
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
<tr id="parameter-virtual_model_slug">
    <td><CopyableCode code="virtual_model_slug" /></td>
    <td><code>string</code></td>
    <td> (wire: virtualModelSlug)</td>
</tr>
<tr id="parameter-vmc_slug">
    <td><CopyableCode code="vmc_slug" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-acting_ip">
    <td><CopyableCode code="acting_ip" /></td>
    <td><code>string</code></td>
    <td> (wire: actingIp)</td>
</tr>
<tr id="parameter-acting_user_agent">
    <td><CopyableCode code="acting_user_agent" /></td>
    <td><code>string</code></td>
    <td> (wire: actingUserAgent)</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-include_archived">
    <td><CopyableCode code="include_archived" /></td>
    <td><code>string</code></td>
    <td> (wire: includeArchived)</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>integer</code></td>
    <td></td>
</tr>
<tr id="parameter-ownerId">
    <td><CopyableCode code="ownerId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-owner_id">
    <td><CopyableCode code="owner_id" /></td>
    <td><code>string</code></td>
    <td> (wire: ownerId)</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
</tr>
<tr id="parameter-teamId">
    <td><CopyableCode code="teamId" /></td>
    <td><code>string</code></td>
    <td>The Team identifier to perform the request on behalf of.</td>
</tr>
<tr id="parameter-team_id">
    <td><CopyableCode code="team_id" /></td>
    <td><code>string</code></td>
    <td>The Team identifier to perform the request on behalf of. (wire: teamId)</td>
</tr>
<tr id="parameter-updated_by">
    <td><CopyableCode code="updated_by" /></td>
    <td><code>string</code></td>
    <td> (wire: updatedBy)</td>
</tr>
<tr id="parameter-virtualModelSlug">
    <td><CopyableCode code="virtualModelSlug" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get_by_slug"
    values={[
        { label: 'get_by_slug', value: 'get_by_slug' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get_by_slug">

Get a virtual model config by path slug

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
FROM vercel.ai_gateway.virtual_model_configs
WHERE vmc_slug = '{{ vmc_slug }}' -- required
AND owner_id = '{{ owner_id }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
<TabItem value="list">

List virtual model configs. For a team, returns all of its VMCs, or with `limit` or `cursor` one page ordered by `virtualModelSlug`. Across teams, pages newest-first. `includeArchived=false` omits archived VMCs.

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
FROM vercel.ai_gateway.virtual_model_configs
WHERE owner_id = '{{ owner_id }}'
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
AND include_archived = '{{ include_archived }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Create a virtual model config (VMC)

```sql
INSERT INTO vercel.ai_gateway.virtual_model_configs (
virtual_model_slug,
display_name,
description,
status,
model_slug,
models,
provider_order,
provider_only,
observability_tags,
provider_options,
byok_credential_ids,
inference_region,
sort,
has,
caching,
service_tier,
provider_timeouts,
zero_data_retention,
hipaa_compliant,
disallow_prompt_training,
speed,
allow_fallback_from_fast,
team_id,
slug
)
SELECT 
'{{ virtual_model_slug }}' /* required */,
'{{ display_name }}',
'{{ description }}',
'{{ status }}',
'{{ model_slug }}',
'{{ models }}',
'{{ provider_order }}',
'{{ provider_only }}',
'{{ observability_tags }}',
'{{ provider_options }}',
'{{ byok_credential_ids }}',
'{{ inference_region }}',
'{{ sort }}',
'{{ has }}',
'{{ caching }}',
'{{ service_tier }}',
'{{ provider_timeouts }}',
{{ zero_data_retention }},
{{ hipaa_compliant }},
{{ disallow_prompt_training }},
'{{ speed }}',
{{ allow_fallback_from_fast }},
'{{ team_id }}',
'{{ slug }}'
RETURNING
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
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: virtual_model_configs
  props:
    - name: virtual_model_slug
      value: "{{ virtual_model_slug }}"
      description: |
        The slug of the virtual model. Requests name it as \`vmc/<slug>\`. \`list\` is reserved.
    - name: display_name
      value: "{{ display_name }}"
      description: |
        The name shown in the UI.
    - name: description
      value: "{{ description }}"
    - name: status
      value: "{{ status }}"
      description: |
        The lifecycle status: \`draft\`, \`active\`, or \`archived\`. Any value other than \`active\` stops it serving requests. Defaults to \`active\`.
    - name: model_slug
      value: "{{ model_slug }}"
      description: |
        The model that the virtual model resolves to: a catalog model such as \`openai/gpt-4o-mini\`, or one of your team's private models as \`private/<slug>\`. Required on create.
    - name: models
      value: "{{ models }}"
      description: |
        The ordered fallback models, optionally led by one conditional \`{ model, when }\` entry.
    - name: provider_order
      value:
        - "{{ provider_order }}"
      description: |
        The providers to try, in order.
    - name: provider_only
      value:
        - "{{ provider_only }}"
      description: |
        Restrict routing to these providers.
    - name: observability_tags
      value:
        - "{{ observability_tags }}"
      description: |
        Observability tags attached to requests through this virtual model.
    - name: provider_options
      value: "{{ provider_options }}"
      description: |
        Provider-specific options, keyed by provider slug. The slug of one of your team's private providers is also valid.
    - name: byok_credential_ids
      value:
        - "{{ byok_credential_ids }}"
      description: |
        The BYOK credentials that this virtual model can use.
    - name: inference_region
      description: |
        The region that requests are pinned to.
      value:
        scope: "{{ scope }}"
        geoRegion: "{{ geoRegion }}"
        providers: "{{ providers }}"
    - name: sort
      value: "{{ sort }}"
      description: |
        Rank eligible providers by an attribute. \`@default\` ignores the value from the inference request.
      valid_values: ['@default', 'cost', 'ttft', 'tps', 'price', 'latency', 'throughput']
    - name: has
      value:
        - "{{ has }}"
      description: |
        Limit providers to those with these features.
    - name: caching
      value: "{{ caching }}"
      description: |
        Use caching if available. \`@default\` ignores the value from the inference request.
      valid_values: ['@default', 'auto']
    - name: service_tier
      value: "{{ service_tier }}"
      description: |
        The service tier for providers that support it. \`@default\` ignores the value from the inference request.
      valid_values: ['@default', 'flex', 'priority', 'fast']
    - name: provider_timeouts
      value: "{{ provider_timeouts }}"
      description: |
        Provider timeouts in milliseconds. \`@default\` ignores the value from the inference request.
      valid_values: ['@default']
    - name: zero_data_retention
      value: {{ zero_data_retention }}
      description: |
        Only use providers with zero data retention.
    - name: hipaa_compliant
      value: {{ hipaa_compliant }}
      description: |
        Only use HIPAA-compliant providers.
    - name: disallow_prompt_training
      value: {{ disallow_prompt_training }}
      description: |
        Only use providers that do not train on prompts.
    - name: speed
      value: "{{ speed }}"
      description: |
        Only use the fastest providers, with short timeouts.
      valid_values: ['fast']
    - name: allow_fallback_from_fast
      value: {{ allow_fallback_from_fast }}
      description: |
        Allow fallback from fast to standard providers on failure.
    - name: team_id
      value: "{{ team_id }}"
      description: The Team identifier to perform the request on behalf of.
      description: The Team identifier to perform the request on behalf of.
    - name: slug
      value: "{{ slug }}"
      description: The Team slug to perform the request on behalf of.
      description: The Team slug to perform the request on behalf of.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update_by_slug"
    values={[
        { label: 'update_by_slug', value: 'update_by_slug' },
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update_by_slug">

Update a virtual model config by path slug

```sql
UPDATE vercel.ai_gateway.virtual_model_configs
SET 
display_name = '{{ display_name }}',
description = '{{ description }}',
status = '{{ status }}',
model_slug = '{{ model_slug }}',
models = '{{ models }}',
provider_order = '{{ provider_order }}',
provider_only = '{{ provider_only }}',
observability_tags = '{{ observability_tags }}',
deleted = {{ deleted }},
provider_options = '{{ provider_options }}',
byok_credential_ids = '{{ byok_credential_ids }}',
inference_region = '{{ inference_region }}',
sort = '{{ sort }}',
has = '{{ has }}',
caching = '{{ caching }}',
service_tier = '{{ service_tier }}',
provider_timeouts = '{{ provider_timeouts }}',
zero_data_retention = {{ zero_data_retention }},
hipaa_compliant = {{ hipaa_compliant }},
disallow_prompt_training = {{ disallow_prompt_training }},
speed = '{{ speed }}',
allow_fallback_from_fast = {{ allow_fallback_from_fast }}
WHERE 
vmc_slug = '{{ vmc_slug }}' --required
AND team_id = '{{ team_id}}'
AND slug = '{{ slug}}'
RETURNING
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
zero_data_retention;
```
</TabItem>
<TabItem value="update">

Update a virtual model config

```sql
UPDATE vercel.ai_gateway.virtual_model_configs
SET 
virtual_model_slug = '{{ virtual_model_slug }}',
display_name = '{{ display_name }}',
description = '{{ description }}',
status = '{{ status }}',
model_slug = '{{ model_slug }}',
models = '{{ models }}',
provider_order = '{{ provider_order }}',
provider_only = '{{ provider_only }}',
observability_tags = '{{ observability_tags }}',
deleted = {{ deleted }},
provider_options = '{{ provider_options }}',
byok_credential_ids = '{{ byok_credential_ids }}',
inference_region = '{{ inference_region }}',
sort = '{{ sort }}',
has = '{{ has }}',
caching = '{{ caching }}',
service_tier = '{{ service_tier }}',
provider_timeouts = '{{ provider_timeouts }}',
zero_data_retention = {{ zero_data_retention }},
hipaa_compliant = {{ hipaa_compliant }},
disallow_prompt_training = {{ disallow_prompt_training }},
speed = '{{ speed }}',
allow_fallback_from_fast = {{ allow_fallback_from_fast }}
WHERE 
virtual_model_slug = '{{ virtual_model_slug }}' --required
AND team_id = '{{ team_id}}'
AND slug = '{{ slug}}'
RETURNING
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
zero_data_retention;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete_by_slug"
    values={[
        { label: 'delete_by_slug', value: 'delete_by_slug' },
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete_by_slug">

Delete a virtual model config by path slug (soft delete)

```sql
DELETE FROM vercel.ai_gateway.virtual_model_configs
WHERE vmc_slug = '{{ vmc_slug }}' --required
AND owner_id = '{{ owner_id }}'
AND updated_by = '{{ updated_by }}'
AND acting_ip = '{{ acting_ip }}'
AND acting_user_agent = '{{ acting_user_agent }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
<TabItem value="delete">

Delete a virtual model config (soft delete)

```sql
DELETE FROM vercel.ai_gateway.virtual_model_configs
WHERE virtual_model_slug = '{{ virtual_model_slug }}' --required
AND owner_id = '{{ owner_id }}'
AND updated_by = '{{ updated_by }}'
AND acting_ip = '{{ acting_ip }}'
AND acting_user_agent = '{{ acting_user_agent }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="get_by_query"
    values={[
        { label: 'get_by_query', value: 'get_by_query' }
    ]}
>
<TabItem value="get_by_query">

Get a virtual model config

```sql
EXEC vercel.ai_gateway.virtual_model_configs.get_by_query 
@ownerId='{{ ownerId }}', 
@virtualModelSlug='{{ virtualModelSlug }}', 
@limit='{{ limit }}', 
@cursor='{{ cursor }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
</Tabs>
