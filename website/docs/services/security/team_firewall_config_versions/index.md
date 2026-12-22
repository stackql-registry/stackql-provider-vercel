--- 
title: team_firewall_config_versions
hide_title: false
hide_table_of_contents: false
keywords:
  - team_firewall_config_versions
  - security
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the team_firewall_config_versions resource in the vercel security service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>team_firewall_config_versions</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="team_firewall_config_versions" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.security.team_firewall_config_versions" /></td></tr>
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
    <td><CopyableCode code="id" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="owner_id" /></td>
    <td><code>string</code></td>
    <td> (wire: ownerId)</td>
</tr>
<tr>
    <td><CopyableCode code="bot_id_enabled" /></td>
    <td><code>boolean</code></td>
    <td> (false, true) (wire: botIdEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="bot_id_routes" /></td>
    <td><code>array</code></td>
    <td> (wire: botIdRoutes)</td>
</tr>
<tr>
    <td><CopyableCode code="changes" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="conditions" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="crs" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="firewall_enabled" /></td>
    <td><code>boolean</code></td>
    <td> (false, true) (wire: firewallEnabled)</td>
</tr>
<tr>
    <td><CopyableCode code="ips" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="log_headers" /></td>
    <td><code>array</code></td>
    <td> (*) (wire: logHeaders)</td>
</tr>
<tr>
    <td><CopyableCode code="managed_rules" /></td>
    <td><code>object</code></td>
    <td> (wire: managedRules)</td>
</tr>
<tr>
    <td><CopyableCode code="project_key" /></td>
    <td><code>string</code></td>
    <td> (wire: projectKey)</td>
</tr>
<tr>
    <td><CopyableCode code="rules" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="rulesets" /></td>
    <td><code>array</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string</code></td>
    <td> (wire: updatedAt)</td>
</tr>
<tr>
    <td><CopyableCode code="version" /></td>
    <td><code>number</code></td>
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
    <td><a href="#parameter-config_version"><code>config_version</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Read a single team-scoped WAF config version (`active`, `draft`, or `&#123;n&#125;`) from the `:configVersion` path segment. Team-scoped mirror of get-firewall-config; use list-team-firewall-config to fetch active + draft together.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-config_version"><code>config_version</code></a>, <a href="#parameter-action"><code>action</code></a>, <a href="#parameter-value"><code>value</code></a>, <a href="#parameter-id"><code>id</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Modify the team-scoped WAF draft config (e.g. add a custom rule). Mirrors the project-scoped modify-firewall-config endpoint but persists to the team's security config draft (`v1_sc#draft`) instead of a project config. The draft is authored only; it is not projected to the proxy metadata row here.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-config_version"><code>config_version</code></a></td>
    <td><a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Delete a team-scoped WAF config version — typically the draft, discarding any staged (unpublished) changes. The active version can never be deleted here. Team-scoped mirror of remove-firewall-config.</td>
</tr>
<tr>
    <td><a href="#activate"><CopyableCode code="activate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-config_version"><code>config_version</code></a></td>
    <td><a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Promotes a team-scoped WAF draft (or a previously published version) to active and projects it to the team security config (`PK=team_&lt;id&gt;`, `SK=v1_sc`) row in the proxy metadata table via &#123;@link applyToTeam&#125;. Team-scoped mirror of activate-firewall-config; there is no project apply or seawall replication.</td>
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
<tr id="parameter-config_version">
    <td><CopyableCode code="config_version" /></td>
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

Read a single team-scoped WAF config version (`active`, `draft`, or `&#123;n&#125;`) from the `:configVersion` path segment. Team-scoped mirror of get-firewall-config; use list-team-firewall-config to fetch active + draft together.

```sql
SELECT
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
version
FROM vercel.security.team_firewall_config_versions
WHERE config_version = '{{ config_version }}' -- required
AND team_id = '{{ team_id }}'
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

Modify the team-scoped WAF draft config (e.g. add a custom rule). Mirrors the project-scoped modify-firewall-config endpoint but persists to the team's security config draft (`v1_sc#draft`) instead of a project config. The draft is authored only; it is not projected to the proxy metadata row here.

```sql
UPDATE vercel.security.team_firewall_config_versions
SET 
action = '{{ action }}',
id = '{{ id }}',
value = '{{ value }}'
WHERE 
config_version = '{{ config_version }}' --required
AND action = '{{ action }}' --required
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


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Delete a team-scoped WAF config version — typically the draft, discarding any staged (unpublished) changes. The active version can never be deleted here. Team-scoped mirror of remove-firewall-config.

```sql
DELETE FROM vercel.security.team_firewall_config_versions
WHERE config_version = '{{ config_version }}' --required
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="activate"
    values={[
        { label: 'activate', value: 'activate' }
    ]}
>
<TabItem value="activate">

Promotes a team-scoped WAF draft (or a previously published version) to active and projects it to the team security config (`PK=team_&lt;id&gt;`, `SK=v1_sc`) row in the proxy metadata table via &#123;@link applyToTeam&#125;. Team-scoped mirror of activate-firewall-config; there is no project apply or seawall replication.

```sql
EXEC vercel.security.team_firewall_config_versions.activate 
@config_version='{{ config_version }}' --required, 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
</Tabs>
