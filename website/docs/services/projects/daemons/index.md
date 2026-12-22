--- 
title: daemons
hide_title: false
hide_table_of_contents: false
keywords:
  - daemons
  - projects
  - vercel
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the daemons resource in the vercel projects service using SQL"
custom_edit_url: null
image: /img/stackql-vercel-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>daemons</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="daemons" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="vercel.projects.daemons" /></td></tr>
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

The daemons of the project and the pagination details.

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
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="deployment_id" /></td>
    <td><code>string</code></td>
    <td>The deployment whose daemons this configuration comes from. Absent for daemons managed through the daemons API. (wire: deploymentId)</td>
</tr>
<tr>
    <td><CopyableCode code="config" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="created_at" /></td>
    <td><code>string</code></td>
    <td> (wire: createdAt)</td>
</tr>
<tr>
    <td><CopyableCode code="instances" /></td>
    <td><code>object</code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="scope" /></td>
    <td><code></code></td>
    <td></td>
</tr>
<tr>
    <td><CopyableCode code="status" /></td>
    <td><code>string</code></td>
    <td> (crash_looping, ready, reconciling, stopped)</td>
</tr>
<tr>
    <td><CopyableCode code="updated_at" /></td>
    <td><code>string</code></td>
    <td> (wire: updatedAt)</td>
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
    <td><a href="#parameter-id_or_name"><code>id_or_name</code></a></td>
    <td><a href="#parameter-limit"><code>limit</code></a>, <a href="#parameter-cursor"><code>cursor</code></a>, <a href="#parameter-scope_type"><code>scope_type</code></a>, <a href="#parameter-scope_value"><code>scope_value</code></a>, <a href="#parameter-team_id"><code>team_id</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>List the daemons of a project.</td>
</tr>
<tr>
    <td><a href="#set_instances"><CopyableCode code="set_instances" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-id_or_name"><code>id_or_name</code></a>, <a href="#parameter-daemon_name"><code>daemon_name</code></a></td>
    <td><a href="#parameter-target"><code>target</code></a>, <a href="#parameter-customEnvironmentId"><code>customEnvironmentId</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Override the instance counts of a daemon in the given regions, without changing its configuration or the overrides of other regions.</td>
</tr>
<tr>
    <td><a href="#restart_instance"><CopyableCode code="restart_instance" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-id_or_name"><code>id_or_name</code></a>, <a href="#parameter-daemon_name"><code>daemon_name</code></a>, <a href="#parameter-instance_id"><code>instance_id</code></a></td>
    <td><a href="#parameter-customEnvironmentId"><code>customEnvironmentId</code></a>, <a href="#parameter-teamId"><code>teamId</code></a>, <a href="#parameter-slug"><code>slug</code></a></td>
    <td>Force restart a running daemon instance in production, or in a custom environment when `customEnvironmentId` is given. The new container starts asynchronously after the restart is accepted.</td>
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
<tr id="parameter-daemon_name">
    <td><CopyableCode code="daemon_name" /></td>
    <td><code>string</code></td>
    <td>The name of the daemon that owns the instance</td>
</tr>
<tr id="parameter-id_or_name">
    <td><CopyableCode code="id_or_name" /></td>
    <td><code>string</code></td>
    <td>The unique project identifier or the project name</td>
</tr>
<tr id="parameter-instance_id">
    <td><CopyableCode code="instance_id" /></td>
    <td><code>string</code></td>
    <td>The ID of the daemon instance to restart</td>
</tr>
<tr id="parameter-cursor">
    <td><CopyableCode code="cursor" /></td>
    <td><code>string</code></td>
    <td>Pagination cursor</td>
</tr>
<tr id="parameter-customEnvironmentId">
    <td><CopyableCode code="customEnvironmentId" /></td>
    <td><code>string</code></td>
    <td>The ID of the custom environment of the instance. Production instances are restarted when omitted.</td>
</tr>
<tr id="parameter-limit">
    <td><CopyableCode code="limit" /></td>
    <td><code>string</code></td>
    <td>Maximum daemons to return (default: 10, max: 100)</td>
</tr>
<tr id="parameter-scope_type">
    <td><CopyableCode code="scope_type" /></td>
    <td><code>string</code></td>
    <td>Filter by scope type (wire: scopeType)</td>
</tr>
<tr id="parameter-scope_value">
    <td><CopyableCode code="scope_value" /></td>
    <td><code>string</code></td>
    <td>Filter by scope value (requires scopeType) (wire: scopeValue)</td>
</tr>
<tr id="parameter-slug">
    <td><CopyableCode code="slug" /></td>
    <td><code>string</code></td>
    <td>The Team slug to perform the request on behalf of.</td>
</tr>
<tr id="parameter-target">
    <td><CopyableCode code="target" /></td>
    <td><code>string</code></td>
    <td>The deployment target for the daemon configuration.</td>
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
    defaultValue="list"
    values={[
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="list">

List the daemons of a project.

```sql
SELECT
name,
deployment_id,
config,
created_at,
instances,
scope,
status,
updated_at
FROM vercel.projects.daemons
WHERE id_or_name = '{{ id_or_name }}' -- required
AND limit = '{{ limit }}'
AND cursor = '{{ cursor }}'
AND scope_type = '{{ scope_type }}'
AND scope_value = '{{ scope_value }}'
AND team_id = '{{ team_id }}'
AND slug = '{{ slug }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="set_instances"
    values={[
        { label: 'set_instances', value: 'set_instances' },
        { label: 'restart_instance', value: 'restart_instance' }
    ]}
>
<TabItem value="set_instances">

Override the instance counts of a daemon in the given regions, without changing its configuration or the overrides of other regions.

```sql
EXEC vercel.projects.daemons.set_instances 
@id_or_name='{{ id_or_name }}' --required, 
@daemon_name='{{ daemon_name }}' --required, 
@target='{{ target }}', 
@customEnvironmentId='{{ customEnvironmentId }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
<TabItem value="restart_instance">

Force restart a running daemon instance in production, or in a custom environment when `customEnvironmentId` is given. The new container starts asynchronously after the restart is accepted.

```sql
EXEC vercel.projects.daemons.restart_instance 
@id_or_name='{{ id_or_name }}' --required, 
@daemon_name='{{ daemon_name }}' --required, 
@instance_id='{{ instance_id }}' --required, 
@customEnvironmentId='{{ customEnvironmentId }}', 
@teamId='{{ teamId }}', 
@slug='{{ slug }}'
;
```
</TabItem>
</Tabs>
