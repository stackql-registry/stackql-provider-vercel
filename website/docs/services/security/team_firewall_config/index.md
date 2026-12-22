--- 
title: team_firewall_config
hide_title: false
hide_table_of_contents: false
keywords:
  - team_firewall_config
  - security
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the team_firewall_config resource in the vercel security service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>team_firewall_config</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="team_firewall_config" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.security.team_firewall_config" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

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
    <td><CopyableCode code="active" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="draft" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="versions" /></td>
    <td><code>array</code></td>
    <td></td>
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
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Lists WAF configs for a team. Before the first publish, `active` is an empty config with version 0, an empty `id`, and `updatedAt` set to the Unix epoch. This default is not stored or included on `fromVersion` pages. `draft` is null when no draft exists.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-action"><code>action</code></a>, <a href="#parameter-value"><code>value</code></a>, <a href="#parameter-id"><code>id</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Apply a single patch to the team-scoped WAF config, publishing straight to active and projecting it to the team security config metadata row via &#123;@link applyToTeam&#125; — bypassing the draft → modify-team-firewall-config → activate-team-firewall-config flow. Any existing draft is preserved (its staged changes are re-applied on top of the new version). Team-scoped mirror of update-config (the single-patch counterpart to put-team-firewall-config).</td>
</tr>
<tr>
    <td><a href="#replace"><CopyableCode code="replace" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-firewall_enabled"><code>firewall_enabled</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Replace the team-scoped WAF config with the provided rules and settings, then publish and project it — the team analog of put-config and the whole-config counterpart to update-team-firewall-config (single patch). Force-applies straight to active, bypassing the draft flow; any existing draft is preserved by re-applying its staged changes on top of the new version.</td>
</tr>
<tr>
    <td><a href="#list_projects"><CopyableCode code="list_projects" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectIds"><code>projectIds</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Batch-read of the active firewall config for a set of the team's projects. Accepts a comma-separated list of project ids and returns a map of project id to the joined project (id, name, slug, avatar) and its public active firewall config (`null` when the project has none). Projects that are unknown to the team, deleted, or not readable by the caller are omitted from the map.</td>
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
<tr id="parameter-projectIds">
    <td><CopyableCode code="projectIds" /></td>
    <td><code>string</code></td>
    <td></td>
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
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' }
    ]}
>
<TabItem value="get">

Lists WAF configs for a team. Before the first publish, `active` is an empty config with version 0, an empty `id`, and `updatedAt` set to the Unix epoch. This default is not stored or included on `fromVersion` pages. `draft` is null when no draft exists.

```sql
SELECT
active,
draft,
versions
FROM vercel.security.team_firewall_config
WHERE team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Apply a single patch to the team-scoped WAF config, publishing straight to active and projecting it to the team security config metadata row via &#123;@link applyToTeam&#125; — bypassing the draft → modify-team-firewall-config → activate-team-firewall-config flow. Any existing draft is preserved (its staged changes are re-applied on top of the new version). Team-scoped mirror of update-config (the single-patch counterpart to put-team-firewall-config).

```sql
UPDATE vercel.security.team_firewall_config
SET 
action = '{{ action }}',
id = '{{ id }}',
value = '{{ value }}'
WHERE 
action = '{{ action }}' --required
AND value = '{{ value }}' --required
AND id = '{{ id }}' --required
AND team_id = '{{ team_id}}'
AND slug = '{{ slug}}'
RETURNING
id,
owner_id,
bot_id_enabled,
bot_id_routes,
changes,
conditions,
crs,
firewall_enabled,
ips,
log_headers,
managed_rules,
project_key,
rules,
rulesets,
updated_at,
version;
```
</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="replace"
    values={[
        { label: 'replace', value: 'replace' }
    ]}
>
<TabItem value="replace">

Replace the team-scoped WAF config with the provided rules and settings, then publish and project it — the team analog of put-config and the whole-config counterpart to update-team-firewall-config (single patch). Force-applies straight to active, bypassing the draft flow; any existing draft is preserved by re-applying its staged changes on top of the new version.

```sql
REPLACE vercel.security.team_firewall_config
SET 
firewall_enabled = {{ firewall_enabled }},
managed_rules = '{{ managed_rules }}',
crs = '{{ crs }}',
rules = '{{ rules }}',
rulesets = '{{ rulesets }}',
ips = '{{ ips }}',
bot_id_enabled = {{ bot_id_enabled }},
log_headers = '{{ log_headers }}'
WHERE 
firewall_enabled = {{ firewall_enabled }} --required
AND team_id = '{{ team_id}}'
AND slug = '{{ slug}}'
RETURNING
active;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="list_projects"
    values={[
        { label: 'list_projects', value: 'list_projects' }
    ]}
>
<TabItem value="list_projects">

Batch-read of the active firewall config for a set of the team's projects. Accepts a comma-separated list of project ids and returns a map of project id to the joined project (id, name, slug, avatar) and its public active firewall config (`null` when the project has none). Projects that are unknown to the team, deleted, or not readable by the caller are omitted from the map.

```sql
EXEC vercel.security.team_firewall_config.list_projects 
@projectIds='{{ projectIds }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
</Tabs>
